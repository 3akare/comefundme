import React from 'react';
import Link from 'next/link';
import { DisclosureBar } from '@/components/DisclosureBar';
import { Footer } from '@/components/Footer';

export default function FlowLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col pt-14 relative">
            <DisclosureBar />

            <header className="absolute top-12 right-4 z-40">
                <Link href="/" className="text-sm font-medium text-gray-500 hover:text-gray-900 bg-white/80 px-3 py-1 rounded-full border shadow-sm backdrop-blur-sm">
                    Exit ✕
                </Link>
            </header>

            <main className="flex-grow flex flex-col">
                {children}
            </main>

            <Footer />
        </div>
    );
}
