import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { db } from '@/db/client';
import { payments, shares } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { Resend } from 'resend';
import ReceiptEmail from '@/emails/receipt';
import { nanoid } from 'nanoid';
import Stripe from 'stripe';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
    const body = await req.text();
    const sig = req.headers.get('stripe-signature');

    if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
        return new NextResponse('Webhook Error: Missing signature or secret', { status: 400 });
    }

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err: any) {
        console.error(`Webhook Error: ${err.message}`);
        return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;
        const consentId = session.metadata?.consentId;
        const amount = session.amount_total; // minor units
        const currency = session.currency?.toUpperCase();
        const email = session.customer_details?.email;

        if (consentId && amount && currency) {
            // 1. Mark payment as paid
            await db.update(payments)
                .set({
                    status: 'paid',
                    customerEmail: email || null
                })
                .where(eq(payments.stripeSessionId, session.id));

            // 2. Generate Share Slug
            const slug = nanoid(10);

            // Determine existing payment ID (we inserted it earlier in checkout action, likely by sessionId logic or we can upsert).
            // Since we used generic nanoid() for ID in action, we need to find it first or update by stripeSessionId.
            // We'll query first to get the payment ID to link to shares.

            const paymentRecord = await db.select().from(payments).where(eq(payments.stripeSessionId, session.id)).limit(1);

            if (paymentRecord.length > 0) {
                // 3. Create Share Record
                await db.insert(shares).values({
                    slug,
                    paymentId: paymentRecord[0].id,
                    amount,
                    currency,
                    createdAt: Math.floor(Date.now() / 1000),
                });

                // 4. Send Email
                const appUrl = process.env.APP_URL || 'http://localhost:3000';
                const shareUrl = `${appUrl}/share/${slug}`;

                // Format amount
                const formatter = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: currency,
                });
                const formattedAmount = formatter.format(amount / 100);

                if (email) {
                    await resend.emails.send({
                        from: process.env.EMAIL_FROM || 'ComeFundMe <no-reply@comefundme.com>',
                        to: email,
                        subject: 'Receipt: Use this to brag',
                        react: ReceiptEmail({
                            amount: formattedAmount,
                            date: new Date().toLocaleDateString(),
                            shareUrl
                        }),
                    });
                }
            }
        }
    }

    return NextResponse.json({ received: true });
}
