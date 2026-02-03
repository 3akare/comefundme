import 'server-only';
import { Resend } from 'resend';
import ReceiptEmail from '@/emails/receipt';

if (!process.env.RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY is missing');
}

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = process.env.EMAIL_FROM || 'ComeFundMe <no-reply@comefundme.com>';

export async function sendReceiptEmail(email: string, amount: string, shareUrl: string) {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: email,
            subject: 'You just ComeFundMe’d yourself',
            react: ReceiptEmail({
                amount,
                date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                shareUrl,
            }),
        });

        if (error) {
            console.error('Resend error:', error);
            throw error;
        }

        return data;
    } catch (e) {
        console.error('Failed to send email:', e);
        // Don't swallow error, let webhook know
        throw e;
    }
}
