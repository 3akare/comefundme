import { db } from '@/db/client';
import { shares } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

async function getShareData(slug: string) {
    const share = await db.query.shares.findFirst({
        where: eq(shares.slug, slug),
    });
    return share;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const share = await getShareData(slug);

    if (!share) {
        return {
            title: 'ComeFundMe - Waste Money Today',
        };
    }

    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: share.currency,
    });
    const amount = formatter.format(share.amount / 100);
    const appUrl = process.env.APP_URL || 'http://localhost:3000';

    // Use a relative URL for the OG image generation, but needs full URL for metadata
    const ogImageUrl = `${appUrl}/api/og?amount=${encodeURIComponent(amount)}`;

    return {
        title: `I just wasted ${amount} on ComeFundMe`,
        description: 'No products. No services. Just bragging rights. Join me in financial nihilism.',
        openGraph: {
            title: `I just wasted ${amount} on ComeFundMe`,
            description: 'No products. No services. Just bragging rights.',
            images: [
                {
                    url: ogImageUrl,
                    width: 1200,
                    height: 630,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `I just wasted ${amount} on ComeFundMe`,
            description: 'Verified Waste.',
            images: [ogImageUrl],
        },
    };
}

export default async function SharePage({ params }: Props) {
    const { slug } = await params;
    const share = await getShareData(slug);

    if (!share) {
        notFound();
    }

    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: share.currency,
    });
    const amount = formatter.format(share.amount / 100);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-black">
            <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl p-8 border-4 border-black dark:border-white text-center transform hover:rotate-1 transition-transform cursor-default">
                <div className="uppercase tracking-widest text-xs font-black text-gray-500 mb-4">
                    Certificate of Responsibility
                </div>

                <h1 className="text-3xl font-black mb-2 dark:text-white">
                    I Passed the Test
                </h1>

                <p className="text-gray-600 dark:text-gray-400 mb-8">
                    I voluntarily gave away my hard-earned money for absolutely nothing.
                </p>

                <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border-dashed border-2 border-red-200 dark:border-red-800 mb-8">
                    <p className="text-sm text-red-600 dark:text-red-400 font-bold uppercase mb-1">
                        Total Amount Wasted
                    </p>
                    <p className="text-5xl font-black text-red-600 dark:text-red-500 font-mono">
                        {amount}
                    </p>
                </div>

                <p className="text-xs text-gray-400 mb-8">
                    Transaction confirmed. Non-refundable. Satire.
                </p>

                <Link
                    href="/"
                    className="block w-full bg-black dark:bg-white text-white dark:text-black font-black text-xl py-4 rounded-xl hover:scale-105 transition-transform"
                >
                    Waste Your Own Money
                </Link>
            </div>

            <div className="mt-8 text-center text-gray-500 text-sm">
                <Link href="/" className="hover:underline">
                    what is this?
                </Link>
            </div>
        </div>
    );
}
