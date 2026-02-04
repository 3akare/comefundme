'use client';

import { useTransition } from 'react';
import { submitConsentStep1 } from '../actions';

export default function ConsentStep1Page() {
    const [isPending, startTransition] = useTransition();

    function handleSubmit(formData: FormData) {
        startTransition(async () => {
            const result = await submitConsentStep1(null, formData);
            if (result?.error) {
                alert(result.error);
            }
        });
    }

    return (
        <div>
            <div>
                <p>Step 01</p>
                <h1>The Commitment</h1>
                <p>Put your money where your mouth is.</p>

                <form action={handleSubmit}>
                    <div>
                        <select name="currency" defaultValue="USD">
                            <option value="USD">USD</option>
                            <option value="NGN">NGN</option>
                            <option value="EUR">EUR</option>
                            <option value="GBP">GBP</option>
                        </select>
                        <input
                            type="number"
                            name="amount"
                            step="1"
                            min="1"
                            required
                            placeholder="0"
                        />
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            id="agreed"
                            name="agreed"
                            required
                        />
                        <label htmlFor="agreed">
                            I understand this is satire. I am voluntarily sending money for no product, purely for the flex.
                        </label>

                        <input
                            type="checkbox"
                            id="age_gate"
                            name="age_gate"
                            required
                        />
                        <label htmlFor="age_gate">
                            I confirm that I am 18+.
                        </label>
                    </div>

                    <button type="submit" disabled={isPending}>
                        {isPending ? 'Validating...' : 'Continue'}
                    </button>
                </form>
            </div>
        </div>
    );
}
