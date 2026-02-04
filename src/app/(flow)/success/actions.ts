/**
 * Success Page - Server Actions
 * Post-payment session cleanup.
 */

'use server';

import { destroySession } from '@/lib/session';

/**
 * Clears the user's session after successful payment.
 */
export async function clearSession(): Promise<void> {
    await destroySession();
}
