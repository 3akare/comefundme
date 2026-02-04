'use server';

import { db } from '@/db/client';
import { consents } from '@/db/schema';
import { setSession, getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { checkRateLimit } from '@/lib/rate-limit';

const MAX_AMOUNT = 10000; // $10,000 limit

const schemaStep1 = z.object({
    amount: z.coerce.number()
        .min(1, "Amount must be at least 1")
        .max(MAX_AMOUNT, `Amount cannot exceed ${MAX_AMOUNT}`),
    currency: z.enum(['USD', 'NGN', 'EUR', 'GBP']),
    agreed: z.string().refine(val => val === 'on', { message: "You must accept the terms" }),
    age_gate: z.string().refine(val => val === 'on', { message: "You must be 18+" }),
});

// Helper to handle rate limit errors specifically
function isRateLimitError(error: any) {
    return error.message && (error.message.includes("Rate limit") || error.message.includes("Too many requests"));
}

export async function submitConsentStep1(prevState: any, formData: FormData) {
    const rawData = {
        amount: formData.get('amount'),
        currency: formData.get('currency'),
        agreed: formData.get('agreed'),
        age_gate: formData.get('age_gate'),
    };

    const validation = schemaStep1.safeParse(rawData);

    if (!validation.success) {
        return { error: validation.error.errors[0].message };
    }

    const { amount, currency } = validation.data;
    const amountMinor = Math.round(amount * 100);

    const consentId = nanoid();
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') || 'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';

    try {
        await checkRateLimit(ip, 'consent_step1', 10, 3600);
    } catch (error: any) {
        if (isRateLimitError(error)) {
            return { error: "Hey! That's enough for now, ok?" };
        }
        return { error: error.message || "Something went wrong" };
    }

    try {
        await db.insert(consents).values({
            id: consentId,
            createdAt: Math.floor(Date.now() / 1000),
            ip,
            userAgent,
            stage1Accepted: 1,
            stage2Accepted: 0,
            stage3Accepted: 0,
            disclosureVersion: 'v1',
        });

        await setSession({
            consentId,
            amount: amountMinor,
            currency,
        });
    } catch (e) {
        return { error: "Failed to save session. Please try again." };
    }

    redirect('/consent/2');
}

export async function submitConsentStep2() {
    const session = await getSession();
    if (!session?.consentId) {
        return { error: "Session expired. Please start over." };
    }

    try {
        await db.update(consents)
            .set({ stage2Accepted: 1 })
            .where(eq(consents.id, session.consentId));
    } catch (e) {
        return { error: "Database error. Please try again." };
    }

    redirect('/consent/3');
}

export async function submitConsentStep3(formData: FormData) {
    const rawAgreed = formData.get('agreed');
    if (rawAgreed !== 'on') {
        return { error: "You must explicitly agree to the terms." };
    }

    const session = await getSession();
    if (!session?.consentId) {
        return { error: "Session expired. Please start over." };
    }

    try {
        await db.update(consents)
            .set({ stage3Accepted: 1 })
            .where(eq(consents.id, session.consentId));
    } catch (e) {
        return { error: "Database error. Please try again." };
    }

    redirect('/checkout');
}
