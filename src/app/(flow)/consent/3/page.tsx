import { submitConsentStep3 } from '../actions';
import Link from 'next/link';

import { getSession } from '@/lib/session';
import { db } from '@/db/client';
import { consents } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

export default async function ConsentStep3() {
    const session = await getSession();
    if (!session?.consentId) redirect('/consent/1');

    // Validate Stage 2 was completed
    const consent = await db.query.consents.findFirst({
        where: eq(consents.id, session.consentId)
    });

    if (!consent || !consent.stage2Accepted) {
        redirect('/consent/2');
    }
    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            <h1 style={{ color: 'red' }}>Final Legal Warning</h1>

            <div style={{ marginBottom: '20px' }}>
                <p>
                    “This is a voluntary, non-refundable payment for entertainment.”
                </p>
                <p>
                    “By continuing, you agree to the <Link href="/terms">Terms</Link>, including arbitration and class-action waiver to the extent permitted by law.”
                </p>
                <p>
                    “Nothing here waives rights you cannot legally waive.”
                </p>
            </div>

            <form action={submitConsentStep3}>
                <div style={{ marginBottom: '20px' }}>
                    <input id="agreed" name="agreed" type="checkbox" required />
                    <label htmlFor="agreed">
                        I agree to the Terms and verify that I am making this payment voluntarily with no expectation of return.
                    </label>
                </div>

                <button type="submit">
                    Proceed to Payment
                </button>
            </form>
        </div>
    );
}
