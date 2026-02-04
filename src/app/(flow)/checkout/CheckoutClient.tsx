'use client';

import { createStripeCheckoutSession } from './actions';
import { useTransition } from 'react';

interface CheckoutClientProps {
    currency: string;
    amount: number;
}

export default function CheckoutClient({ currency, amount }: CheckoutClientProps) {
    const [isPending, startTransition] = useTransition();

    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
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
            <p>You are about to pay</p>
            <h1>{displayAmount}</h1>
            <p>For absolutely nothing.</p>

            <div>
                <strong>Satire Notice</strong>
                <p>No refunds. No products. Just vibes.</p>
            </div>

            <form action={handlePay}>
                <button type="submit" disabled={isPending}>
                    {isPending ? "Processing..." : `Pay ${displayAmount}`}
                </button>
            </form>

            <p>Secure payment processed by Stripe.</p>
        </div>
    );
}
