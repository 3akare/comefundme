import Link from 'next/link';

export function DisclosureBar() {
    return (
        <div style={{ borderBottom: '1px solid black', padding: '10px', background: 'yellow' }}>
            <strong>SATIRE - NO REFUNDS - VOLUNTARY</strong>
            <span style={{ float: 'right' }}>
                <Link href="/terms">Terms</Link> | <Link href="/refunds">Refunds</Link>
            </span>
        </div>
    );
}
