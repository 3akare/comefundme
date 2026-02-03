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
            <Preview>Receipt for your voluntary payment to ComeFundMe</Preview>
            <Body style={{ backgroundColor: '#ffffff', fontFamily: 'sans-serif' }}>
                <Container style={{ margin: '0 auto', padding: '20px 0 48px', maxWidth: '560px' }}>
                    <Heading style={{ fontSize: '24px', letterSpacing: '-0.5px', lineHeight: '1.3', fontWeight: '400', color: '#484848', padding: '17px 0 0' }}>
                        Receipt from ComeFundMe
                    </Heading>

                    <Section style={{ padding: '24px', border: 'solid 1px #dedede', borderRadius: '5px', textAlign: 'center' }}>
                        <Text style={{ margin: '0 0 10px 0', textAlign: 'left' }}>
                            Hello,
                        </Text>
                        <Text style={{ margin: '0 0 10px 0', textAlign: 'left' }}>
                            We received your payment of <strong>{amount}</strong> on {date}.
                        </Text>
                        <Text style={{ margin: '0 0 10px 0', textAlign: 'left', color: 'red', fontWeight: 'bold' }}>
                            As agreed, this transaction is non-refundable.
                        </Text>

                        <Hr style={{ borderColor: '#dddddd', marginTop: '20px', marginBottom: '20px' }} />

                        <Text style={{ margin: '0 0 10px 0', textAlign: 'left' }}>
                            You've proven your point. Now prove it to others.
                        </Text>

                        <Link
                            href={shareUrl}
                            style={{ backgroundColor: '#000000', borderRadius: '5px', color: '#ffffff', fontSize: '16px', fontWeight: 'bold', textDecoration: 'none', textAlign: 'center', display: 'block', width: '100%', padding: '10px' }}
                        >
                            View Your Badge of Honor
                        </Link>
                    </Section>

                    <Text style={{ textAlign: 'center', color: '#706a7b', fontSize: '12px', marginTop: '20px' }}>
                        © {new Date().getFullYear()} ComeFundMe. This is a satire project.
                    </Text>
                </Container>
            </Body>
        </Html>
    );
}
