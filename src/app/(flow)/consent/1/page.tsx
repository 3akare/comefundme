import { submitConsentStep1 } from '../actions';

export default function ConsentStep1() {
    return (
        <div className="max-w-md mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800">
            <h1 className="text-2xl font-bold mb-6 text-center">Initial Commitment</h1>

            <form action={submitConsentStep1} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                        How much would you like to donate?
                    </label>
                    <div className="flex gap-2">
                        <select
                            name="currency"
                            className="bg-gray-50 dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white rounded-lg block p-2.5"
                            defaultValue="USD"
                        >
                            <option value="USD">USD ($)</option>
                            <option value="NGN">NGN (₦)</option>
                            <option value="EUR">EUR (€)</option>
                            <option value="GBP">GBP (£)</option>
                        </select>
                        <input
                            type="number"
                            name="amount"
                            step="0.01"
                            min="1"
                            required
                            placeholder="0.00"
                            className="bg-gray-50 dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white rounded-lg block w-full p-2.5"
                        />
                    </div>
                </div>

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
                        I understand this is <span className="font-bold text-red-600">satire</span>. I am voluntarily sending money for no product/service, and I understand I will <span className="font-bold text-red-600">NOT receive a refund</span>.
                    </label>
                </div>

                <div className="flex items-start">
                    <div className="flex items-center h-5">
                        <input
                            id="age_gate"
                            name="age_gate"
                            type="checkbox"
                            required
                            className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                        />
                    </div>
                    <label htmlFor="age_gate" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                        I confirm that I am <span className="font-bold">18 years of age or older</span>.
                    </label>
                </div>

                <button
                    type="submit"
                    className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-lg px-5 py-3 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 transition-colors"
                >
                    Continue
                </button>
            </form>
        </div>
    );
}
