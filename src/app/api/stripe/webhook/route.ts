import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { db } from '@/db/client';
import { payments, shares } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { sendReceiptEmail } from '@/lib/email';
import { nanoid } from 'nanoid';
import Stripe from 'stripe';



export async function POST(req: NextRequest) {
    try {
        const body = await req.text();
        const sig = req.headers.get('stripe-signature');

        if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
            console.error('Webhook Error: Missing signature or secret');
            return new NextResponse('Webhook Error: Missing signature or secret', { status: 400 });
        }

        let event: Stripe.Event;

        try {
            event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
        } catch (err: any) {
            console.error(`Webhook Signature Verification Error: ${err.message}`);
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
                    const shareUrl = `${appUrl}/s/${slug}`;

                    // Format amount
                    const formatter = new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: currency,
                    });
                    const formattedAmount = formatter.format(amount / 100);

                    if (email) {
                        try {
                            await sendReceiptEmail(email, formattedAmount, shareUrl);
                        } catch (error) {
                            console.error('Error sending receipt email:', error);
                        }
                    }
                }
            }
        }

        return NextResponse.json({ received: true });
    } catch (err: any) {
        console.error('CRITICAL WEBHOOK ERROR:', err);
        return new NextResponse(`Internal Server Error: ${err.message}`, { status: 500 });
    }
}
