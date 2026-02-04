import { createStripeCheckoutSession } from './actions';
import { getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import { db } from '@/db/client';
import { consents } from '@/db/schema';
import { eq } from 'drizzle-orm';

export default async function CheckoutPage() {
    const session = await getSession();

    if (!session?.consentId) {
        redirect('/consent/1');
    }

    // Validate Stage 3 was completed
    const consent = await db.query.consents.findFirst({
        where: eq(consents.id, session.consentId)
    });

    if (!consent || !consent.stage3Accepted) {
        redirect('/consent/3');
    }

    // Format amount for display
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: session.currency,
    });

    const displayAmount = formatter.format(session.amount / 100);

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '20px' }}>
            <h1>Time to Pay Up</h1>

            <div style={{ borderTop: '1px dashed black', borderBottom: '1px dashed black', padding: '20px', margin: '20px 0' }}>
                <p>TOTAL AMOUNT</p>
                <p style={{ fontSize: '40px', fontWeight: 'bold' }}>{displayAmount}</p>
            </div>

            <div style={{ border: '2px solid red', padding: '10px', color: 'red', textTransform: 'uppercase' }}>
                <p><strong>CONFIRMATION:</strong></p>
                <p>You are sending money for NOTHING.</p>
                <p>No refunds. No recourse.</p>
                <p>By clicking Pay, you agree to the <a href="/terms">Terms</a>.</p>
            </div>

            <form action={createStripeCheckoutSession} style={{ marginTop: '20px' }}>
                <button
                    type="submit"
                    style={{ background: 'green', color: 'white', fontSize: '20px', padding: '15px 30px', fontWeight: 'bold' }}
                >
                    Pay {displayAmount}
                </button>
            </form>

            <p>Secure payment processed by Stripe.</p>
        </div>
    );
}
