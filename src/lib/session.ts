/**
 * Session Management (Production-Grade)
 * Uses signed JWTs for secure, tamper-proof session cookies.
 */

import 'server-only';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';

// ─────────────────────────────────────────────────────────────────────────────
// Configuration
// ─────────────────────────────────────────────────────────────────────────────

const COOKIE_NAME = 'comefundme_session';
const ALGORITHM = 'HS256';
const EXPIRATION = '1day';
const MAX_AGE_SECONDS = 60 * 60 * 24; // 1 day

// SECURITY: Require SESSION_SECRET in production
if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is required in production. Set a secure 32+ character secret.');
}

const secretKey = new TextEncoder().encode(
    process.env.SESSION_SECRET || 'dev-only-secret-not-for-production-use'
);

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface SessionData {
    consentId: string;
    amount: number;      // In minor units (cents)
    currency: string;    // ISO 4217 code (e.g., 'USD')
}

// ─────────────────────────────────────────────────────────────────────────────
// Core Functions
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Encrypts session data into a signed JWT.
 */
async function encrypt(payload: SessionData): Promise<string> {
    return new SignJWT(payload as unknown as Record<string, unknown>)
        .setProtectedHeader({ alg: ALGORITHM })
        .setIssuedAt()
        .setExpirationTime(EXPIRATION)
        .sign(secretKey);
}

/**
 * Decrypts and verifies a session JWT.
 * Returns null if invalid or expired.
 */
async function decrypt(token: string | undefined): Promise<SessionData | null> {
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, secretKey, {
            algorithms: [ALGORITHM],
        });
        return payload as unknown as SessionData;
    } catch {
        return null;
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Saves session data to an encrypted cookie.
 */
export async function setSession(data: SessionData): Promise<void> {
    const token = await encrypt(data);
    const cookieStore = await cookies();

    cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: MAX_AGE_SECONDS,
    });
}

/**
 * Retrieves and decrypts the current session.
 * Returns null if no session exists or it's invalid.
 */
export async function getSession(): Promise<SessionData | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    return decrypt(token);
}

/**
 * Destroys the current session by deleting the cookie.
 */
export async function destroySession(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}
