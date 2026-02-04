import Link from 'next/link';

export default function FlowLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            <header>
                <Link href="/">
                    Exit
                </Link>
            </header>
            <main>
                {children}
            </main>
        </div>
    );
}
