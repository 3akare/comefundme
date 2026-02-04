'use client';

import { useTransition } from 'react';
import Link from 'next/link';
import { submitConsentStep2 } from '../actions';

export default function ConsentStep2Client() {
    const [isPending, startTransition] = useTransition();

    function handleSubmit() {
        startTransition(async () => {
            const result = await submitConsentStep2();
            if (result?.error) {
                alert(result.error);
            }
        });
    }

    return (
        <div>
            <Link href="/consent/1">Back</Link>

            <p>Step 02</p>
            <h1>Are you sure?</h1>
            <p>We really need to make sure you know what's happening.</p>

            {/* Confirmation Checkbox */}
            <input
                type="checkbox"
                id="agreed"
                name="agreed"
                required
            />
            <label htmlFor="agreed">
                I know exactly what I'm doing.
            </label>

            <form action={handleSubmit}>
                <button type="submit" disabled={isPending}>
                    {isPending ? 'Processing...' : 'I Accept Fate'}
                </button>
            </form>
        </div>
    );
}
