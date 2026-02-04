import Link from 'next/link';

export default function LandingPage() {
    return (
        <div>
            <main>
                <div>
                    <h1>Come Fund Me.</h1>
                    <blockquote>
                        "If you can't buy it twice, you can't afford it."
                        <br />
                        — Jay-Z (Allegedly)
                    </blockquote>

                    <p>
                        Prove you have disposable income by sending it to the void.
                        <br />
                        Returns: 0%. Satisfaction: 100%.
                    </p>

                    <Link href="/consent/1">
                        <button>Start the Flex</button>
                    </Link>
                </div>
            </main>
        </div>
    );
}
