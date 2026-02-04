import { createStripeCheckoutSession } from './actions';
import { getSession } from '@/lib/session';
import { redirect } from 'next/navigation';

export default async function CheckoutPage() {
    const session = await getSession();

    if (!session?.consentId) {
        redirect('/');
    }

    // Format amount for display
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: session.currency,
    });

    const displayAmount = formatter.format(session.amount / 100);

    return (
        <div className="max-w-md mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800 text-center">
            <h1 className="text-3xl font-black mb-2">Time to Pay Up</h1>

            <div className="my-8 py-8 border-y border-dashed border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-2">Total Amount</p>
                <p className="text-5xl font-bold font-mono">{displayAmount}</p>
            </div>

            <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg text-sm border-2 border-red-500">
                <p className="font-extrabold text-lg mb-2">CONFIRMATION:</p>
                <p className="font-bold">You are sending money for NOTHING.</p>
                <p className="font-bold">No refunds. No recourse.</p>
                <p className="mt-1">By clicking Pay, you agree to the <a href="/terms" className="underline">Terms</a>.</p>
            </div>

            <form action={createStripeCheckoutSession}>
                <button
                    type="submit"
                    className="w-full text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:ring-green-300 font-bold rounded-lg text-xl px-5 py-4 dark:focus:ring-green-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                    Pay {displayAmount}
                </button>
            </form>

            <p className="mt-4 text-xs text-gray-400">
                Secure payment processed by Stripe.
            </p>
        </div>
    );
}
