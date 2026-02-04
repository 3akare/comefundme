import Link from 'next/link';
import React from 'react';

export function Footer() {
    return (
        <footer style={{ borderTop: '1px solid black', marginTop: '20px', padding: '20px' }}>
            <p>&copy; {new Date().getFullYear()} ComeFundMe. Satire Project.</p>
            <p>
                <Link href="/terms">Terms</Link> | <Link href="/privacy">Privacy</Link> | <Link href="/refunds">No Refunds</Link>
            </p>
        </footer>
    );
}
