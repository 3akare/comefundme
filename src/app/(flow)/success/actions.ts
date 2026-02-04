'use server';

import { destroySession } from '@/lib/session';

export async function clearSession() {
    await destroySession();
}
