import Link from 'next/link';

export function Footer() {
    return (
        <footer>
            <div>
                <Link href="/terms">Terms</Link> |
                <Link href="/privacy">Privacy</Link> |
                <Link href="/refunds">Refunds</Link>
            </div>
            <p>&copy; {new Date().getFullYear()} ComeFundMe. Satire Project.</p>
        </footer>
    );
}
