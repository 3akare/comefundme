import {
    Html,
    Head,
    Preview,
    Body,
    Container,
    Heading,
    Text,
    Link,
    Hr,
    Section,
} from '@react-email/components';
import * as React from 'react';

interface ReceiptEmailProps {
    amount: string;
    date: string;
    shareUrl: string;
}

export default function ReceiptEmail({
    amount,
    date,
    shareUrl,
}: ReceiptEmailProps) {
    return (
        <Html>
            <Head />
            <Preview>You just ComeFundMe’d yourself.</Preview>
            <Body style={{ backgroundColor: '#ffffff', fontFamily: 'sans-serif' }}>
                <Container style={{ margin: '0 auto', padding: '20px 0 48px', maxWidth: '560px' }}>
                    <Heading style={{ fontSize: '32px', letterSpacing: '-0.5px', lineHeight: '1.2', fontWeight: '800', color: '#111', padding: '17px 0 0', textAlign: 'center' }}>
                        You just ComeFundMe’d yourself.
                    </Heading>

                    <Section style={{ padding: '24px', border: 'solid 1px #dedede', borderRadius: '12px', textAlign: 'center', marginTop: '32px' }}>
                        <Text style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#555' }}>
                            Payment Confirmed
                        </Text>
                        <Heading as="h2" style={{ margin: '0 0 20px 0', fontSize: '48px', fontWeight: '900', color: '#000' }}>
                            {amount}
                        </Heading>
                        <Text style={{ margin: '0 0 20px 0', fontSize: '14px', color: '#888' }}>
                            {date}
                        </Text>

                        <Hr style={{ borderColor: '#dddddd', marginTop: '20px', marginBottom: '20px' }} />

                        <Link
                            href={shareUrl}
                            style={{ backgroundColor: '#000000', borderRadius: '8px', color: '#ffffff', fontSize: '18px', fontWeight: 'bold', textDecoration: 'none', textAlign: 'center', display: 'block', width: '100%', padding: '16px 0' }}
                        >
                            Share your shame/pride
                        </Link>
                    </Section>

                    <Section style={{ marginTop: '32px', textAlign: 'center', color: '#888', fontSize: '12px' }}>
                        <Text style={{ margin: '4px 0' }}>
                            This is a voluntary, non-refundable payment.
                        </Text>
                        <Text style={{ margin: '4px 0' }}>
                            This project is for entertainment/satire purposes only.
                        </Text>
                        <Text style={{ margin: '16px 0 0 0' }}>
                            © {new Date().getFullYear()} ComeFundMe.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}
