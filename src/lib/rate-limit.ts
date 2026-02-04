/**
 * Rate Limiting (Database-Backed)
 * Prevents abuse by limiting requests per IP/action within a time window.
 */

import { db } from '@/db/client';
import { rateLimits } from '@/db/schema';
import { eq } from 'drizzle-orm';

// ─────────────────────────────────────────────────────────────────────────────
// Configuration
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULT_LIMIT = 10;
const DEFAULT_WINDOW_SECONDS = 3600; // 1 hour

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Checks and enforces rate limits using MySQL.
 * Throws an error if the limit is exceeded.
 *
 * @param identifier - Unique identifier (e.g., IP address)
 * @param action - Action name (e.g., 'consent_step1', 'checkout_init')
 * @param limit - Max requests allowed within the window
 * @param windowSeconds - Time window in seconds
 */
export async function checkRateLimit(
    identifier: string,
    action: string,
    limit: number = DEFAULT_LIMIT,
    windowSeconds: number = DEFAULT_WINDOW_SECONDS
): Promise<void> {
    const key = `${identifier}:${action}`;
    const now = Math.floor(Date.now() / 1000);

    const records = await db
        .select()
        .from(rateLimits)
        .where(eq(rateLimits.key, key))
        .limit(1);

    // First request for this key
    if (records.length === 0) {
        await db.insert(rateLimits).values({
            key,
            count: 1,
            lastRequest: now,
        });
        return;
    }

    const record = records[0];
    const windowExpired = now - record.lastRequest > windowSeconds;

    if (windowExpired) {
        // Reset the counter
        await db
            .update(rateLimits)
            .set({ count: 1, lastRequest: now })
            .where(eq(rateLimits.key, key));
        return;
    }

    // Within window - check limit
    if (record.count >= limit) {
        throw new Error('Rate limit exceeded. Try again later.');
    }

    // Increment counter
    await db
        .update(rateLimits)
        .set({ count: record.count + 1, lastRequest: now })
        .where(eq(rateLimits.key, key));
}
