import { getSession } from '@/lib/session';
import { db } from '@/db/client';
import { consents } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';
import ConsentStep2Client from './ConsentStep2Client';

export default async function ConsentStep2Page() {
    const session = await getSession();
    if (!session?.consentId) redirect('/consent/1');

    // Validate Stage 1 was completed
    const consent = await db.query.consents.findFirst({
        where: eq(consents.id, session.consentId)
    });

    if (!consent || !consent.stage1Accepted) {
        redirect('/consent/1');
    }

    return <ConsentStep2Client />;
}
