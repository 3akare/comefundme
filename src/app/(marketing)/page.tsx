import Link from 'next/link';
import { Footer } from '@/components/Footer';

export default function LandingPage() {
    return (
        <div>
            <main style={{ textAlign: 'center', marginTop: '50px' }}>
                <h1>ComeFundMe</h1>

                <div>
                    <p>
                        Send the exact purchase amount to us as a test.<br />
                        <strong>It will NOT be returned.</strong>
                    </p>

                    <blockquote>
                        “If you can’t buy it twice, you can’t afford it.”
                        <footer>— often attributed to Jay-Z</footer>
                    </blockquote>

                    <div style={{ marginTop: '40px' }}>
                        <Link href="/consent/1">
                            <button style={{ fontSize: '20px', padding: '10px 20px' }}>
                                Start the test
                            </button>
                        </Link>
                    </div>

                    <p>
                        This is a satire project. No goods or services are provided.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}
