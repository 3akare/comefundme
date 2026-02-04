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

    const { data, error } = useSWR(
        sessionId ? `/api/payments/by-session?session_id=${sessionId}` : null,
        fetcher,
        { refreshInterval: 1000 }
    );

    const status = data?.status;
    const slug = data?.slug;
    const amount = data?.amount || 0;
    const currency = data?.currency || 'USD';
    const isPaid = status === 'paid';

    useEffect(() => {
        if (isPaid) {
            import('./actions').then(mod => mod.clearSession());
        }
    }, [isPaid]);

    const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/s/${slug}` : '';

    const handleCopy = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareText = "I just wasted money on absolutely nothing. Beat that.";
    const waLink = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;

    const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency });

    return (
        <div>
            {status === 'loading' || (!data && !error) ? (
                <div>
                    <p>Confirming your bad decision...</p>
                </div>
            ) : isPaid ? (
                <div>
                    <h1>Legendary Status</h1>
                    <p>
                        You wasted <strong>{formatter.format(amount / 100)}</strong> on nothing.
                    </p>

                    {slug && (
                        <div>
                            <p>Your Receipt</p>
                            <div>
                                <input readOnly value={shareUrl} />
                                <button onClick={handleCopy}>
                                    {copied ? 'Copied' : 'Copy'}
                                </button>
                            </div>

                            <div>
                                <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">
                                    Share on X
                                </a>
                                |
                                <a href={waLink} target="_blank" rel="noopener noreferrer">
                                    Share on WhatsApp
                                </a>
                            </div>
                        </div>
                    )}

                    <Link href="/">Start Over (Why?)</Link>
                </div>
            ) : (
                <div>
                    <p>Something went wrong.</p>
                    <button onClick={() => window.location.reload()}>
                        Refresh Status
                    </button>
                </div>
            )}
        </div>
    );
}
