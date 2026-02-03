export default function PrivacyPage() {
    return (
        <div className="max-w-3xl mx-auto p-8 prose dark:prose-invert">
            <h1>Privacy Policy</h1>

            <h2>1. What We Collect</h2>
            <ul>
                <li><strong>Stripe Payment Data:</strong> Email, payment method details (processed securely by Stripe).</li>
                <li><strong>Technical Data:</strong> IP address, User Agent (browser details) for fraud prevention and consent logging.</li>
                <li><strong>Consent Records:</strong> We store a timestamped record of your agreement to our terms.</li>
            </ul>

            <h2>2. How We Use It</h2>
            <p>
                To process your payment, prevent fraud, and send you your receipt (and "bragging rights" link). We do not sell your data.
            </p>

            <h2>3. Third Parties</h2>
            <p>
                We use Stripe for payments and Resend for transactional emails. Their privacy policies apply to their respective services.
            </p>
        </div>
    );
}
