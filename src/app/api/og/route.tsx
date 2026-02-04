/**
 * OG Image Generator
 * Creates dynamic Open Graph images for share pages.
 */

import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

// ─────────────────────────────────────────────────────────────────────────────
// Security: Input Validation
// ─────────────────────────────────────────────────────────────────────────────

function sanitizeAmount(input: string | null): string {
    if (!input) return '$0.00';

    // Only allow currency symbols, numbers, commas, periods, and spaces
    const sanitized = input.replace(/[^$€£¥₦0-9.,\s]/g, '');

    // Limit length to prevent abuse
    if (sanitized.length > 20) {
        return sanitized.slice(0, 20);
    }

    return sanitized || '$0.00';
}

// ─────────────────────────────────────────────────────────────────────────────
// Route Handler
// ─────────────────────────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const amount = sanitizeAmount(searchParams.get('amount'));

        return new ImageResponse(
            (
                <div
                    style={{
                        height: '100%',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#fff',
                        fontFamily: 'sans-serif',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '4px solid #000',
                            padding: '40px 60px',
                            borderRadius: '20px',
                            boxShadow: '10px 10px 0px #000',
                            backgroundColor: '#fff',
                        }}
                    >
                        <h1 style={{ fontSize: 60, fontWeight: '900', margin: 0, color: '#000' }}>
                            I Was Scammed By
                        </h1>
                        <h1 style={{ fontSize: 60, fontWeight: '900', margin: 0, color: '#000' }}>
                            Myself
                        </h1>

                        <div
                            style={{
                                display: 'flex',
                                fontSize: 100,
                                fontWeight: '900',
                                margin: '20px 0',
                                color: 'red',
                            }}
                        >
                            {amount}
                        </div>

                        <p style={{ fontSize: 30, color: '#666', margin: 0 }}>
                            ComeFundMe • Verified Waste
                        </p>
                    </div>
                </div>
            ),
            {
                width: 1200,
                height: 630,
            }
        );
    } catch (error) {
        console.error('[OG] Image generation failed:', error);
        return new Response('Failed to generate image', { status: 500 });
    }
}