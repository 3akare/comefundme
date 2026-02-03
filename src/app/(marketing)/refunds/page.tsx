import Link from 'next/link';

export default function RefundsPage() {
    return (
        <div className="max-w-xl mx-auto p-8 text-center min-h-[60vh] flex flex-col items-center justify-center">
            <h1 className="text-4xl font-black mb-6 text-red-600">No Refunds</h1>

            <p className="text-xl mb-8">
                We were very clear about this.
            </p>

            <div className="text-left bg-gray-50 dark:bg-zinc-900 p-6 rounded-lg border border-gray-200 dark:border-zinc-700 mb-8 max-w-md">
                <p className="mb-4">
                    <strong>Policy:</strong> All payments are final and non-refundable.
                </p>
                <p className="mb-4">
                    <strong>Disputes:</strong> By using this service, you agreed to our Terms of Service and acknowledged multiple warnings that this transaction is for entertainment only.
                </p>
                <p>
                    Any chargeback attempts will be contested with the full evidence of your digital consent and IP logs.
                </p>
            </div>

            <Link href="/" className="text-blue-600 hover:underline">
                Return Home
            </Link>
        </div>
    );
}
