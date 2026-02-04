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

export async function submitConsentStep1(formData: FormData) {
    const rawData = {
        amount: formData.get('amount'),
        currency: formData.get('currency'),
        agreed: formData.get('agreed'),
        age_gate: formData.get('age_gate'),
    };

    const validation = schemaStep1.safeParse(rawData);

    if (!validation.success) {
        // In a real app, return errors to form.
        // For simplicity here, we'll just throw or let it fail.
        console.error(validation.error);
        throw new Error("Validation failed");
    }

    const { amount, currency } = validation.data;

    // Minor units conversion (simplified)
    // Assuming inputs are "major" units like 10.50 -> 1050
    const amountMinor = Math.round(amount * 100);

    const consentId = nanoid();
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') || 'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';

    // Rate Limit: 10 consents per hour per IP
    try {
        await checkRateLimit(ip, 'consent_step1', 10, 3600);
    } catch (error: any) {
        throw new Error(error.message);
    }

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

    redirect('/consent/2');
}

export async function submitConsentStep2() {
    const session = await getSession();
    if (!session?.consentId) {
        redirect('/');
    }

    await db.update(consents)
        .set({ stage2Accepted: 1 })
        .where(eq(consents.id, session.consentId));

    redirect('/consent/3');
}

export async function submitConsentStep3(formData: FormData) {
    const rawAgreed = formData.get('agreed');
    if (rawAgreed !== 'on') {
        throw new Error("You must agree to the terms.");
    }

    const session = await getSession();
    if (!session?.consentId) {
        redirect('/');
    }

    await db.update(consents)
        .set({ stage3Accepted: 1 })
        .where(eq(consents.id, session.consentId));

    redirect('/checkout');
}
