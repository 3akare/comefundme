'use server';

import { stripe } from '@/lib/stripe';
import { getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import { db } from '@/db/client';
import { payments } from '@/db/schema';
import { nanoid } from 'nanoid';
import { eq } from 'drizzle-orm';
import { checkRateLimit } from '@/lib/rate-limit';
import { headers } from 'next/headers';

export async function createStripeCheckoutSession() {
    const session = await getSession();

    if (!session?.consentId || !session?.amount || !session?.currency) {
        redirect('/');
    }

    // Rate Limiting (Database-backed)
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') || 'unknown';

    try {
        // 5 checkout attempts per hour per IP
        await checkRateLimit(ip, 'checkout_init', 5, 3600);
    } catch (error: any) {
        throw new Error(error.message);
    }

    // Also check attempts for this specific consent ID (existing logic)
    const attemptCount = await db.query.payments.findMany({
        where: eq(payments.consentId, session.consentId)
    });

    if (attemptCount.length > 5) {
        throw new Error("Too many checkout attempts. Please restart the process.");
    }

    const appUrl = process.env.APP_URL || 'http://localhost:3000';

    // Create Stripe Session
    const checkoutSession = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
            {
                price_data: {
                    currency: session.currency,
                    product_data: {
                        name: 'ComeFundMe Satirical Donation',
                        description: 'Voluntary payment for no goods or services.',
                    },
                    unit_amount: session.amount, // already in minor units
                },
                quantity: 1,
            },
        ],
        mode: 'payment',
        success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${appUrl}/checkout?canceled=1`,
        metadata: {
            consentId: session.consentId,
            disclosureVersion: 'v1',
        },
        customer_email: undefined, // Let Stripe collect it or pass if we had it
    });

    if (!checkoutSession.url) {
        throw new Error('Failed to create Stripe Checkout session');
    }

    // Record preliminary payment attempt (optional, but good for tracking)
    const paymentId = nanoid();
    await db.insert(payments).values({
        id: paymentId,
        consentId: session.consentId,
        amount: session.amount,
        currency: session.currency,
        stripeSessionId: checkoutSession.id,
        status: 'created',
        createdAt: Math.floor(Date.now() / 1000),
    });

    redirect(checkoutSession.url);
}
