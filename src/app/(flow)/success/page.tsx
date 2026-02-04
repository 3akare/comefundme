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

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '20px' }}>
            {status === 'loading' || (!data && !error) ? (
                <div>
                    <p>Validating your bad decision...</p>
                </div>
            ) : isPaid ? (
                <div>
                    <p style={{ fontSize: '40px' }}>✅</p>
                    <h1 style={{ color: 'green' }}>Paid</h1>
                    <p>
                        You successfully bought nothing. <br />
                        Now, make sure everyone knows.
                    </p>

                    {slug && (
                        <div style={{ border: '1px solid #ccc', padding: '15px', marginTop: '20px' }}>
                            <p><strong>YOUR BADGE OF HONOR</strong></p>

                            <div style={{ display: 'flex', gap: '10px', margin: '10px 0' }}>
                                <input
                                    type="text"
                                    readOnly
                                    value={shareUrl}
                                    style={{ flex: 1, padding: '5px' }}
                                />
                                <button onClick={handleCopy}>
                                    {copied ? 'Copied!' : 'Copy'}
                                </button>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                <a
                                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    [Share on X]
                                </a>
                                <a
                                    href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    [WhatsApp]
                                </a>
                            </div>
                        </div>
                    )}

                    <div style={{ marginTop: '30px' }}>
                        <Link href="/">Start Over (Why?)</Link>
                    </div>
                </div>
            ) : (
                <div>
                    <p style={{ color: 'red', fontWeight: 'bold' }}>Something went wrong or payment pending.</p>
                    <button onClick={() => window.location.reload()}>Refresh Status</button>
                </div>
            )}
        </div>
    );
}
