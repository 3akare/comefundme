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
            <Body>
                <Container>
                    <Heading>
                        You just ComeFundMe’d yourself.
                    </Heading>

                    <div>
                        <Text>
                            Payment Confirmed
                        </Text>
                        <Heading as="h2">
                            {amount}
                        </Heading>
                        <Text>
                            {date}
                        </Text>

                        <Hr />

                        <Link href={shareUrl}>
                            Share your shame/pride
                        </Link>
                    </div>

                    <div>
                        <Text>
                            This is a voluntary, non-refundable payment.
                        </Text>
                        <Text>
                            This project is for entertainment/satire purposes only.
                        </Text>
                        <Text>
                            © {new Date().getFullYear()} ComeFundMe.
                        </Text>
                    </div>
                </Container>
            </Body>
        </Html>
    );
}
