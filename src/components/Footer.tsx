import Link from 'next/link';
import React from 'react';

export function Footer() {
    return (
        <footer className="w-full bg-gray-100 dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800 py-8 mt-auto">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">
                <div className="mb-4 md:mb-0">
                    <p>&copy; {new Date().getFullYear()} ComeFundMe. This is a satire project.</p>
                </div>
                <div className="flex gap-6">
                    <Link href="/terms" className="hover:underline hover:text-gray-900 dark:hover:text-white">
                        Terms
                    </Link>
                    <Link href="/privacy" className="hover:underline hover:text-gray-900 dark:hover:text-white">
                        Privacy
                    </Link>
                    <Link href="/refunds" className="hover:underline hover:text-gray-900 dark:hover:text-white font-bold text-red-600 dark:text-red-400">
                        No Refunds
                    </Link>
                </div>
            </div>
        </footer>
    );
}
