import { db } from '@/db/client';
import { rateLimits } from '@/db/schema';
import { eq, sql } from 'drizzle-orm';

/**
 * Check and enforce rate limits using MySQL.
 * @param identifier Unique identifier (e.g. IP address)
 * @param action Action name (e.g. 'consent_step1')
 * @param limit Max requests allowed
 * @param windowSeconds Time window in seconds
 */
export async function checkRateLimit(identifier: string, action: string, limit: number = 10, windowSeconds: number = 3600) {
    const key = `${identifier}:${action}`;
    const now = Math.floor(Date.now() / 1000);

    // Try to get existing record
    const record = await db.select().from(rateLimits).where(eq(rateLimits.key, key)).limit(1);

    if (record.length === 0) {
        // Create new record
        await db.insert(rateLimits).values({
            key,
            count: 1,
            lastRequest: now,
        });
        return;
    }

    const { count, lastRequest } = record[0];

    if (now - lastRequest > windowSeconds) {
        // Window expired, reset
        await db.update(rateLimits)
            .set({ count: 1, lastRequest: now })
            .where(eq(rateLimits.key, key));
    } else {
        // Within window
        if (count >= limit) {
            throw new Error(`Rate limit exceeded. Try again later.`);
        }

        // Increment
        await db.update(rateLimits)
            .set({ count: count + 1, lastRequest: now })
            .where(eq(rateLimits.key, key));
    }
}
