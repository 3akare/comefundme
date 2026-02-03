import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db/client';
import { payments, shares } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
        return new NextResponse('Missing session_id', { status: 400 });
    }

    // Find payment by stripeSessionId
    const paymentRecord = await db.query.payments.findFirst({
        where: eq(payments.stripeSessionId, sessionId),
    });

    if (!paymentRecord) {
        return new NextResponse('Payment not found', { status: 404 });
    }

    // Manual query for share if define relations isn't set up fully in schema yet for automated with:
    // Let's just double check or do a separate query to be safe.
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
