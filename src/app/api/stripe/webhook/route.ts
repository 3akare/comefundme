/**
 * Stripe Webhook Handler
 * Processes checkout.session.completed events securely.
 */

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { db } from '@/db/client';
import { payments, shares } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { sendReceiptEmail } from '@/lib/email';
import { nanoid } from 'nanoid';
import Stripe from 'stripe';

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Handler
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
    try {
        const body = await req.text();
        const signature = req.headers.get('stripe-signature');

        // SECURITY: Validate required headers
        if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
            console.error('[Webhook] Missing signature or secret');
            return new NextResponse('Webhook configuration error', { status: 400 });
        }

        // SECURITY: Verify webhook signature
        let event: Stripe.Event;
        try {
            event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
        } catch (err) {
            console.error('[Webhook] Signature verification failed:', err);
            return new NextResponse('Invalid signature', { status: 400 });
        }

        // Process checkout completion
        if (event.type === 'checkout.session.completed') {
            await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
        }

        return NextResponse.json({ received: true });
    } catch (err) {
        console.error('[Webhook] Internal error:', err);
        // SECURITY: Generic error message to client
        return new NextResponse('Webhook processing failed', { status: 500 });
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Event Handlers
// ─────────────────────────────────────────────────────────────────────────────

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
    const consentId = session.metadata?.consentId;
    const amount = session.amount_total;
    const currency = session.currency?.toUpperCase();
    const email = session.customer_details?.email;

    if (!consentId || !amount || !currency) {
        console.error('[Webhook] Missing required session data');
        return;
    }

    // 1. Mark payment as paid
    await db.update(payments)
        .set({
            status: 'paid',
            customerEmail: email || null,
        })
        .where(eq(payments.stripeSessionId, session.id));

    // 2. Get payment record
    const paymentRecord = await db
        .select()
        .from(payments)
        .where(eq(payments.stripeSessionId, session.id))
        .limit(1);

    if (paymentRecord.length === 0) {
        console.error('[Webhook] Payment record not found for session:', session.id);
        return;
    }

    // 3. Create share slug
    const slug = nanoid(10);
    await db.insert(shares).values({
        slug,
        paymentId: paymentRecord[0].id,
        amount,
        currency,
        createdAt: Math.floor(Date.now() / 1000),
    });

    // 4. Send receipt email
    if (email) {
        const appUrl = process.env.APP_URL || 'http://localhost:3000';
        const shareUrl = `${appUrl}/s/${slug}`;
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency,
        });

        try {
            await sendReceiptEmail(email, formatter.format(amount / 100), shareUrl);
        } catch (error) {
            console.error('[Webhook] Email send failed:', error);
            // Don't throw - payment was successful
        }
    }
}
