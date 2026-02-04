/**
 * Payment Status API
 * Returns payment status by Stripe session ID.
 */

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db/client';
import { payments, shares, rateLimits } from '@/db/schema';
import { eq } from 'drizzle-orm';

// ─────────────────────────────────────────────────────────────────────────────
// Rate Limiting (Inline for this endpoint)
// ─────────────────────────────────────────────────────────────────────────────

async function checkEndpointRateLimit(ip: string): Promise<boolean> {
    const key = `${ip}:payment_status`;
    const now = Math.floor(Date.now() / 1000);
    const limit = 60; // 60 requests per minute
    const windowSeconds = 60;

    const records = await db
        .select()
        .from(rateLimits)
        .where(eq(rateLimits.key, key))
        .limit(1);

    if (records.length === 0) {
        await db.insert(rateLimits).values({ key, count: 1, lastRequest: now });
        return true;
    }

    const record = records[0];
    if (now - record.lastRequest > windowSeconds) {
        await db.update(rateLimits).set({ count: 1, lastRequest: now }).where(eq(rateLimits.key, key));
        return true;
    }

    if (record.count >= limit) {
        return false;
    }

    await db.update(rateLimits).set({ count: record.count + 1 }).where(eq(rateLimits.key, key));
    return true;
}

// ─────────────────────────────────────────────────────────────────────────────
// Route Handler
// ─────────────────────────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
    // SECURITY: Rate limiting to prevent enumeration
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const allowed = await checkEndpointRateLimit(ip);

    if (!allowed) {
        return new NextResponse('Too many requests', { status: 429 });
    }

    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
        return new NextResponse('Missing session_id', { status: 400 });
    }

    // SECURITY: Validate session ID format (Stripe session IDs start with 'cs_')
    if (!sessionId.startsWith('cs_') || sessionId.length > 100) {
        return new NextResponse('Invalid session_id', { status: 400 });
    }

    const paymentRecord = await db.query.payments.findFirst({
        where: eq(payments.stripeSessionId, sessionId),
    });

    if (!paymentRecord) {
        return new NextResponse('Payment not found', { status: 404 });
    }

    const shareRecord = await db.query.shares.findFirst({
        where: eq(shares.paymentId, paymentRecord.id),
    });

    return NextResponse.json({
        status: paymentRecord.status,
        slug: shareRecord?.slug,
        amount: paymentRecord.amount,
        currency: paymentRecord.currency,
    });
}
