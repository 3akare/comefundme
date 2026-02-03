import Link from 'next/link';
import { DisclosureBar } from '@/components/DisclosureBar';
import { Footer } from '@/components/Footer';

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
            <DisclosureBar />

            <main className="flex-grow flex flex-col items-center justify-center p-4 pt-16 text-center">
                <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">
                    ComeFundMe
                </h1>

                <div className="max-w-2xl mx-auto space-y-8">
                    <p className="text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300">
                        Send the exact purchase amount to us as a test.<br />
                        <span className="font-bold text-red-600 dark:text-red-500">It will NOT be returned.</span>
                    </p>

                    <blockquote className="border-l-4 border-black dark:border-white pl-4 italic text-lg md:text-xl text-left mx-auto max-w-lg bg-gray-50 dark:bg-zinc-900 p-4 rounded-r-lg">
                        “If you can’t buy it twice, you can’t afford it.”
                        <footer className="mt-2 text-sm font-bold not-italic">— often attributed to Jay-Z</footer>
                    </blockquote>

                    <div className="pt-8">
                        <Link
                            href="/consent/1"
                            className="inline-block bg-black dark:bg-white text-white dark:text-black text-2xl font-bold py-4 px-12 rounded-full hover:scale-105 transition-transform shadow-lg hover:shadow-xl"
                        >
                            Start the test
                        </Link>
                    </div>

                    <p className="text-sm text-gray-500 mt-4">
                        This is a satire project. No goods or services are provided.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}
