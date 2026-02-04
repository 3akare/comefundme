'use client';

import { useTransition } from 'react';
import { createStripeCheckoutSession } from './actions';

// ─────────────────────────────────────────────────────────────────────────────
// Checkout Client Component
// Displays payment summary and initiates Stripe checkout.
// ─────────────────────────────────────────────────────────────────────────────

interface CheckoutClientProps {
    currency: string;
    amount: number; // In minor units (cents)
}

export default function CheckoutClient({ currency, amount }: CheckoutClientProps) {
    const [isPending, startTransition] = useTransition();

    // Format amount for display
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
    });
    const displayAmount = formatter.format(amount / 100);

    function handlePay() {
        startTransition(async () => {
            const result = await createStripeCheckoutSession();
            if (result?.error) {
                alert(result.error);
            }
        });
    }

    return (
        <div>
            {/* Payment Summary */}
            <p>You are about to pay</p>
            <h1>{displayAmount}</h1>
            <p>For absolutely nothing.</p>

            {/* Satire Notice */}
            <div>
                <strong>Satire Notice</strong>
                <p>No refunds. No products. Just vibes.</p>
            </div>

            {/* Payment Button */}
            <form action={handlePay}>
                <button type="submit" disabled={isPending}>
                    {isPending ? 'Processing...' : `Pay ${displayAmount}`}
                </button>
            </form>

            <p>Secure payment processed by Stripe.</p>
        </div>
    );
}
