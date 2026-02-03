import { submitConsentStep3 } from '../actions';
import Link from 'next/link';

export default function ConsentStep3() {
    return (
        <div className="max-w-md mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800">
            <h1 className="text-2xl font-bold mb-6 text-center text-red-600">Final Legal Warning</h1>

            <div className="space-y-4 mb-8 text-sm text-gray-700 dark:text-gray-300">
                <p className="font-bold">
                    “This is a voluntary, non-refundable payment for entertainment.”
                </p>
                <p>
                    “By continuing, you agree to the <Link href="/terms" className="underline">Terms</Link>, including arbitration and class-action waiver to the extent permitted by law.”
                </p>
                <p className="italic text-gray-500">
                    “Nothing here waives rights you cannot legally waive.”
                </p>
            </div>

            <form action={submitConsentStep3} className="space-y-6">
                <div className="flex items-start">
                    <div className="flex items-center h-5">
                        <input
                            id="agreed"
                            name="agreed"
                            type="checkbox"
                            required
                            className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                        />
                    </div>
                    <label htmlFor="agreed" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                        I agree to the Terms and verify that I am making this payment voluntarily with no expectation of return.
                    </label>
                </div>

                <button
                    type="submit"
                    className="w-full text-white bg-black hover:bg-gray-800 focus:ring-4 focus:ring-gray-300 font-bold rounded-lg text-lg px-5 py-3 dark:bg-white dark:text-black dark:hover:bg-gray-200 focus:outline-none dark:focus:ring-gray-800 transition-colors"
                >
                    Proceed to Payment
                </button>
            </form>
        </div>
    );
}
