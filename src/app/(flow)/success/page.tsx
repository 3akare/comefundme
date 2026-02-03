'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function SuccessPage() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const [copied, setCopied] = useState(false);

    // Poll for payment status
    const { data, error } = useSWR(
        sessionId ? `/api/payments/by-session?session_id=${sessionId}` : null,
        fetcher,
        { refreshInterval: 1000 }
    );

    const status = data?.status;
    const slug = data?.slug;
    const isPaid = status === 'paid';

    const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/s/${slug}` : '';

    const handleCopy = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareText = "I just wasted money on absolutely nothing. Beat that.";

    return (
        <div className="max-w-md mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800 text-center min-h-[400px] flex flex-col items-center justify-center">
            {status === 'loading' || (!data && !error) ? (
                <div className="animate-pulse flex flex-col items-center">
                    <div className="h-12 w-12 bg-gray-200 rounded-full mb-4"></div>
                    <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                    <p className="text-gray-500 text-sm">Validating your bad decision...</p>
                </div>
            ) : isPaid ? (
                <div className="space-y-6 w-full">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-2">
                        <span className="text-4xl">✅</span>
                    </div>

                    <h1 className="text-3xl font-black text-green-600 dark:text-green-400">
                        Paid
                    </h1>

                    <p className="text-gray-600 dark:text-gray-300">
                        You successfully bought nothing. <br />
                        Now, make sure everyone knows.
                    </p>

                    {slug && (
                        <div className="bg-gray-50 dark:bg-zinc-800 p-4 rounded-lg border border-gray-200 dark:border-zinc-700">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                                Your Badge of Honor
                            </p>

                            <div className="flex items-center gap-2 mb-4">
                                <input
                                    type="text"
                                    readOnly
                                    value={shareUrl}
                                    className="flex-1 bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 text-sm rounded px-3 py-2 text-gray-600 dark:text-gray-300 focus:outline-none"
                                />
                                <button
                                    onClick={handleCopy}
                                    className="bg-gray-200 hover:bg-gray-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-gray-800 dark:text-gray-200 text-sm font-bold py-2 px-3 rounded transition-colors"
                                >
                                    {copied ? 'Copied!' : 'Copy'}
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <a
                                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 transition-colors"
                                >
                                    Share on X
                                </a>
                                <a
                                    href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-2 rounded font-bold hover:bg-[#20bd5a] transition-colors"
                                >
                                    WhatsApp
                                </a>
                            </div>
                        </div>
                    )}

                    <Link href="/" className="block text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 mt-8">
                        Start Over (Why?)
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    <p className="text-red-500 font-bold">Something went wrong or payment pending.</p>
                    <button onClick={() => window.location.reload()} className="underline">
                        Refresh Status
                    </button>
                </div>
            )}
        </div>
    );
}
