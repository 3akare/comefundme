import 'server-only';
import { cookies } from 'next/headers';

const COOKIE_NAME = 'comefundme_session';

// In a real app we'd sign/encrypt this properly.
// For now, we'll store basic JSON. 
// A production app SHOULD use a library like `iron-session` or `jose` for secure cookies.

export type SessionData = {
    consentId: string;
    amount: number;
    currency: string;
};

export async function setSession(data: SessionData) {
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, JSON.stringify(data), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24, // 1 day
    });
}

export async function getSession(): Promise<SessionData | null> {
    const cookieStore = await cookies();
    const value = cookieStore.get(COOKIE_NAME)?.value;

    if (!value) return null;

    try {
        return JSON.parse(value) as SessionData;
    } catch (e) {
        return null;
    }
}

export async function destroySession() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}
