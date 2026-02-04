import { submitConsentStep1 } from '../actions';

export default function ConsentStep1() {
    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            <h1>Initial Commitment</h1>

            <form action={submitConsentStep1}>
                <div style={{ marginBottom: '20px' }}>
                    <label>How much would you like to donate?</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <select name="currency" defaultValue="USD">
                            <option value="USD">USD ($)</option>
                            <option value="NGN">NGN (₦)</option>
                            <option value="EUR">EUR (€)</option>
                            <option value="GBP">GBP (£)</option>
                        </select>
                        <input
                            type="number"
                            name="amount"
                            step="0.01"
                            min="1"
                            required
                            placeholder="0.00"
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <input id="agreed" name="agreed" type="checkbox" required />
                    <label htmlFor="agreed">
                        I understand this is <strong>satire</strong>. I am voluntarily sending money for no product/service, and I understand I will <strong>NOT receive a refund</strong>.
                    </label>
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <input id="age_gate" name="age_gate" type="checkbox" required />
                    <label htmlFor="age_gate">
                        I confirm that I am <strong>18 years of age or older</strong>.
                    </label>
                </div>

                <button type="submit">
                    Continue
                </button>
            </form>
        </div>
    );
}
