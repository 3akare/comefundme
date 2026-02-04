'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';

// ─────────────────────────────────────────────────────────────────────────────
// Success Page
// Displays payment confirmation and share options.
// ─────────────────────────────────────────────────────────────────────────────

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

    // Extract payment data
    const status = data?.status;
    const slug = data?.slug;
    const amount = data?.amount || 0;
    const currency = data?.currency || 'USD';
    const isPaid = status === 'paid';

    // Clear session after successful payment
    useEffect(() => {
        if (isPaid) {
            import('./actions').then(mod => mod.clearSession());
        }
    }, [isPaid]);

    // Build share URL
    const shareUrl = typeof window !== 'undefined'
        ? `${window.location.origin}/s/${slug}`
        : '';

    // Copy handler
    const handleCopy = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Share text and links
    const shareText = 'I just wasted money on absolutely nothing. Beat that.';
    const whatsappLink = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
    const twitterLink = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;

    // Format amount
    const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency });

    // ─────────────────────────────────────────────────────────────────────────
    // Render
    // ─────────────────────────────────────────────────────────────────────────

    // Loading state
    if (status === 'loading' || (!data && !error)) {
        return (
            <div>
                <p>Confirming your bad decision...</p>
            </div>
        );
    }

    // Error state
    if (!isPaid) {
        return (
            <div>
                <p>Something went wrong.</p>
                <button onClick={() => window.location.reload()}>
                    Refresh Status
                </button>
            </div>
        );
    }

    // Success state
    return (
        <div>
            <h1>Legendary Status</h1>
            <p>
                You wasted <strong>{formatter.format(amount / 100)}</strong> on nothing.
            </p>

            {slug && (
                <div>
                    <p>Your Receipt</p>

                    {/* Copy Link */}
                    <div>
                        <input readOnly value={shareUrl} />
                        <button onClick={handleCopy}>
                            {copied ? 'Copied' : 'Copy'}
                        </button>
                    </div>

                    {/* Share Links */}
                    <div>
                        <a href={twitterLink} target="_blank" rel="noopener noreferrer">
                            Share on X
                        </a>
                        {' | '}
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                            Share on WhatsApp
                        </a>
                    </div>
                </div>
            )}

            <Link href="/">Start Over (Why?)</Link>
        </div>
    );
}
