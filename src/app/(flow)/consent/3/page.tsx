'use client';

import { useTransition } from 'react';
import { submitConsentStep3 } from '../actions';
import Link from 'next/link';

export default function ConsentStep3() {
    const [isPending, startTransition] = useTransition();

    function handleSubmit(formData: FormData) {
        startTransition(async () => {
            const result = await submitConsentStep3(formData);
            if (result?.error) {
                alert(result.error);
            }
        });
    }

    return (
        <div>
            <Link href="/consent/2">Back</Link>
            <p>Final Step</p>
            <h1>One Last Thing</h1>

            <p>"This is a voluntary, non-refundable payment for entertainment."</p>
            <p>"By continuing, you agree to the <Link href="/terms">Terms</Link>."</p>

            <form action={handleSubmit}>
                <input
                    type='checkbox'
                    id="agreed"
                    name="agreed"
                    required
                />
                <label htmlFor="agreed">I agree. I am making this payment voluntarily with no expectation of return.</label>

                <button type="submit" disabled={isPending}>
                    {isPending ? "Starting Upgrade..." : "Proceed to Payment"}
                </button>
            </form>
        </div>
    );
}
