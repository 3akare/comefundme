import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const amount = searchParams.get('amount') || '$0.00';
        const date = searchParams.get('date') || new Date().toLocaleDateString();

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
                        style={
                            {
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '4px solid #000',
                                padding: '40px 60px',
                                borderRadius: '20px',
                                boxShadow: '10px 10px 0px #000',
                                backgroundColor: '#fff',
                            }
                        }
                    >
                        <h1 style={{ fontSize: 60, fontWeight: '900', margin: 0, color: '#000' }}>
                            I Was Scammed By
                        </h1>
                        < h1 style={{ fontSize: 60, fontWeight: '900', margin: 0, color: '#000' }
                        }>
                            Myself
                        </h1>

                        < div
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

                        < p style={{ fontSize: 30, color: '#666', margin: 0 }}>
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
    } catch (e: any) {
        console.log(`${e.message}`);
        return new Response(`Failed to generate the image`, {
            status: 500,
        });
    }
}