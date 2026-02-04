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

// Minimums (in minor units) roughly equivalent to $0.50 USD
const MINIMUMS: Record<string, number> = {
    'USD': 50,
    'EUR': 50,
    'GBP': 40,
    'NGN': 70000,
};

function validateMinimum(amount: number, currency: string) {
    const min = MINIMUMS[currency] || 50;
    if (amount < min) {
        throw new Error(`Amount too low. Minimum is ${min / 100} ${currency}.`);
    }
}

function isRateLimitError(error: any) {
    return error.message && (error.message.includes("Rate limit") || error.message.includes("Too many requests"));
}

export async function createStripeCheckoutSession() {
    const session = await getSession();

    if (!session?.consentId || !session?.amount || !session?.currency) {
        return { error: "Session invalid. Please start over." };
    }

    // Rate Limiting
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') || 'unknown';

    try {
        await checkRateLimit(ip, 'checkout_init', 5, 3600);
    } catch (error: any) {
        if (isRateLimitError(error)) {
            return { error: "Hey! That's enough for now, ok?" };
        }
        return { error: error.message };
    }

    // Validation
    try {
        validateMinimum(session.amount, session.currency);
    } catch (e: any) {
        return { error: e.message };
    }

    // Check existing attempts
    const attemptCount = await db.query.payments.findMany({
        where: eq(payments.consentId, session.consentId)
    });

    if (attemptCount.length > 5) {
        return { error: "Too many checkout attempts. Please restart the process." };
    }

    const appUrl = process.env.APP_URL || 'http://localhost:3000';

    let checkoutSession;
    try {
        checkoutSession = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: session.currency,
                        product_data: {
                            name: 'ComeFundMe Satirical Donation',
                            description: 'Voluntary payment for no goods or services.',
                        },
                        unit_amount: session.amount,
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
        });
    } catch (e: any) {
        return { error: "Stripe error: " + e.message };
    }

    if (!checkoutSession.url) {
        return { error: 'Failed to create Stripe Checkout session' };
    }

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
