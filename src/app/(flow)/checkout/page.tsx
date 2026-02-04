import { getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import { db } from '@/db/client';
import { consents } from '@/db/schema';
import { eq } from 'drizzle-orm';
import CheckoutClient from './CheckoutClient';

export default async function CheckoutPage() {
    const session = await getSession();

    if (!session?.consentId) {
        redirect('/consent/1');
    }

    const consent = await db.query.consents.findFirst({
        where: eq(consents.id, session.consentId)
    });

    if (!consent || !consent.stage3Accepted) {
        redirect('/consent/3');
    }

    return <CheckoutClient currency={session.currency} amount={session.amount} />;
}
