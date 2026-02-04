/**
 * Email Service
 * Sends transactional emails using Resend.
 */

import 'server-only';
import { Resend } from 'resend';
import ReceiptEmail from '@/emails/receipt';

// ─────────────────────────────────────────────────────────────────────────────
// Configuration
// ─────────────────────────────────────────────────────────────────────────────

if (!process.env.RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY is missing');
}

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = process.env.EMAIL_FROM || 'ComeFundMe <no-reply@comefundme.com>';

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Sends a receipt email after a successful payment.
 *
 * @param email - Recipient email address
 * @param amount - Formatted amount string (e.g., '$10.00')
 * @param shareUrl - Public share URL for the receipt
 */
export async function sendReceiptEmail(
    email: string,
    amount: string,
    shareUrl: string
): Promise<void> {
    const formattedDate = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });

    const { error } = await resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: "You just ComeFundMe'd yourself",
        react: ReceiptEmail({
            amount,
            date: formattedDate,
            shareUrl,
        }),
    });

    if (error) {
        console.error('[Email] Failed to send receipt:', error);
        throw error;
    }
}
