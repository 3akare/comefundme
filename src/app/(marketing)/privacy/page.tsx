export default function PrivacyPage() {
    return (
        <section>
            <h3>1. Information We Collect</h3>
            <p>We collect information you provide directly to us when you make a transaction, including:</p>
            <ul>
                <li>Payment usage information (processed securely by Stripe).</li>
                <li>System metadata (IP address, browser type) for security and rate limiting.</li>
            </ul>

            <h3>2. How We Use Information</h3>
            <p>We use the information to:</p>
            <ul>
                <li>Process your voluntary payments.</li>
                <li>Prevent fraud and abuse.</li>
                <li>Analyze trends to understand why people pay for nothing.</li>
            </ul>

            <h3>3. Data Sharing</h3>
            <p>We do not sell your personal data. We share data only with:</p>
            <ul>
                <li><strong>Stripe:</strong> For payment processing.</li>
                <li><strong>Legal Authorities:</strong> If compelled by law or to protect our rights.</li>
            </ul>

            <h3>4. Cookies</h3>
            <p>We use a single session cookie to track your progress through the waivers. We do not use third-party tracking pixels.</p>
        </section>
    );
}
