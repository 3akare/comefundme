import Link from 'next/link';

export function DisclosureBar() {
    return (
        <div className="fixed top-0 left-0 w-full bg-yellow-400 text-black px-4 py-2 text-xs font-bold z-50 flex justify-between items-center shadow-md">
            <div className="flex gap-2 sm:gap-4 overflow-x-auto whitespace-nowrap">
                <span>⚠️ VOLUNTARY</span>
                <span>•</span>
                <span>NO REFUNDS</span>
                <span>•</span>
                <span>SATIRE/ENTERTAINMENT</span>
            </div>
            <div className="flex gap-4 shrink-0">
                <Link href="/terms" className="hover:underline">Terms</Link>
                <Link href="/refunds" className="hover:underline">Refunds</Link>
            </div>
        </div>
    );
}
