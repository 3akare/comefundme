'use server';

import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { eq } from 'drizzle-orm';

import { db } from '@/db/client';
import { consents } from '@/db/schema';
import { setSession, getSession } from '@/lib/session';
import { checkRateLimit } from '@/lib/rate-limit';

const MAX_AMOUNT = 10000;
const RATE_LIMIT_MESSAGE = "Hey! That's enough for now, ok?";

const step1Schema = z.object({
    amount: z.coerce.number()
        .min(1, 'Amount must be at least 1')
        .max(MAX_AMOUNT, `Amount cannot exceed ${MAX_AMOUNT}`),
    currency: z.enum(['USD', 'NGN', 'EUR', 'GBP']),
    agreed: z.string().refine(val => val === 'on', 'You must accept the terms'),
    age_gate: z.string().refine(val => val === 'on', 'You must be 18+'),
});

function isRateLimitError(error: unknown): boolean {
    if (error instanceof Error) {
        return error.message.includes('Rate limit') || error.message.includes('Too many');
    }
    return false;
}

async function getClientInfo() {
    const headersList = await headers();
    return {
        ip: headersList.get('x-forwarded-for') || 'unknown',
        userAgent: headersList.get('user-agent') || 'unknown',
    };
}

export async function submitConsentStep1(
    _prevState: unknown,
    formData: FormData
): Promise<{ error?: string } | void> {
    const validation = step1Schema.safeParse({
        amount: formData.get('amount'),
        currency: formData.get('currency'),
        agreed: formData.get('agreed'),
        age_gate: formData.get('age_gate'),
    });

    if (!validation.success) {
        return { error: validation.error.issues[0].message };
    }

    const { amount, currency } = validation.data;
    const amountInMinorUnits = Math.round(amount * 100);
    const { ip, userAgent } = await getClientInfo();

    try {
        await checkRateLimit(ip, 'consent_step1', 10, 3600);
    } catch (error) {
        if (isRateLimitError(error)) {
            return { error: RATE_LIMIT_MESSAGE };
        }
        return { error: 'Something went wrong. Please try again.' };
    }

    const consentId = nanoid();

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
            amount: amountInMinorUnits,
            currency,
        });
    } catch {
        return { error: 'Failed to save session. Please try again.' };
    }

    redirect('/consent/2');
}

export async function submitConsentStep2(): Promise<{ error?: string } | void> {
    const session = await getSession();

    if (!session?.consentId) {
        return { error: 'Session expired. Please start over.' };
    }

    try {
        await db.update(consents)
            .set({ stage2Accepted: 1 })
            .where(eq(consents.id, session.consentId));
    } catch {
        return { error: 'Database error. Please try again.' };
    }

    redirect('/consent/3');
}

export async function submitConsentStep3(
    formData: FormData
): Promise<{ error?: string } | void> {
    if (formData.get('agreed') !== 'on') {
        return { error: 'You must explicitly agree to the terms.' };
    }

    const session = await getSession();

    if (!session?.consentId) {
        return { error: 'Session expired. Please start over.' };
    }

    try {
        await db.update(consents)
            .set({ stage3Accepted: 1 })
            .where(eq(consents.id, session.consentId));
    } catch {
        return { error: 'Database error. Please try again.' };
    }

    redirect('/checkout');
}
