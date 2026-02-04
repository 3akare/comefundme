/**
 * Checkout Flow - Server Actions
 * Creates Stripe checkout sessions and records payment attempts.
 */

'use server';

import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { nanoid } from 'nanoid';
import { eq } from 'drizzle-orm';

import { stripe } from '@/lib/stripe';
import { getSession } from '@/lib/session';
import { checkRateLimit } from '@/lib/rate-limit';
import { db } from '@/db/client';
import { payments } from '@/db/schema';

// ─────────────────────────────────────────────────────────────────────────────
// Configuration
// ─────────────────────────────────────────────────────────────────────────────

const RATE_LIMIT_MESSAGE = "Hey! That's enough for now, ok?";
const MAX_CHECKOUT_ATTEMPTS = 5;

/** Minimum amounts in minor units (cents), roughly equivalent to $0.50 USD */
const MINIMUM_AMOUNTS: Record<string, number> = {
    USD: 50,
    EUR: 50,
    GBP: 40,
    NGN: 70000,
};

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function validateMinimumAmount(amount: number, currency: string): void {
    const minimum = MINIMUM_AMOUNTS[currency] || 50;
    if (amount < minimum) {
        throw new Error(`Amount too low. Minimum is ${minimum / 100} ${currency}.`);
    }
}

function isRateLimitError(error: unknown): boolean {
    if (error instanceof Error) {
        return error.message.includes('Rate limit') || error.message.includes('Too many');
    }
    return false;
}

async function getClientIp(): Promise<string> {
    const headersList = await headers();
    return headersList.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Action
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Creates a Stripe checkout session and redirects the user.
 */
export async function createStripeCheckoutSession(): Promise<{ error?: string } | void> {
    const session = await getSession();

    // Validate session
    if (!session?.consentId || !session?.amount || !session?.currency) {
        return { error: 'Session invalid. Please start over.' };
    }

    const ip = await getClientIp();

    // Check rate limit
    try {
        await checkRateLimit(ip, 'checkout_init', 5, 3600);
    } catch (error) {
        if (isRateLimitError(error)) {
            return { error: RATE_LIMIT_MESSAGE };
        }
        return { error: 'Something went wrong. Please try again.' };
    }

    // Validate minimum amount
    try {
        validateMinimumAmount(session.amount, session.currency);
    } catch (error) {
        return { error: error instanceof Error ? error.message : 'Invalid amount' };
    }

    // Check for abuse (too many attempts)
    const existingAttempts = await db.query.payments.findMany({
        where: eq(payments.consentId, session.consentId),
    });

    if (existingAttempts.length > MAX_CHECKOUT_ATTEMPTS) {
        return { error: 'Too many checkout attempts. Please restart the process.' };
    }

    // Create Stripe session
    const appUrl = process.env.APP_URL || 'http://localhost:3000';

    let checkoutSession;
    try {
        checkoutSession = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [{
                price_data: {
                    currency: session.currency,
                    product_data: {
                        name: 'ComeFundMe Satirical Donation',
                        description: 'Voluntary payment for no goods or services.',
                    },
                    unit_amount: session.amount,
                },
                quantity: 1,
            }],
            mode: 'payment',
            success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${appUrl}/checkout?canceled=1`,
            metadata: {
                consentId: session.consentId,
                disclosureVersion: 'v1',
            },
        });
    } catch (error) {
        // SECURITY: Log details server-side, return generic message
        console.error('[Checkout] Stripe error:', error);
        return { error: 'Payment processing failed. Please try again.' };
    }

    if (!checkoutSession.url) {
        return { error: 'Payment setup failed. Please try again.' };
    }

    // Record payment attempt
    await db.insert(payments).values({
        id: nanoid(),
        consentId: session.consentId,
        amount: session.amount,
        currency: session.currency,
        stripeSessionId: checkoutSession.id,
        status: 'created',
        createdAt: Math.floor(Date.now() / 1000),
    });

    redirect(checkoutSession.url);
}
