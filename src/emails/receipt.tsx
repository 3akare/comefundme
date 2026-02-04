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
    Img,
} from '@react-email/components';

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
            <Preview>You just ComeFundMe'd yourself.</Preview>
            <Body>
                <Container>
                    <Section>
                        <Heading>
                            ComeFundMe
                        </Heading>
                        <Text>
                            You just ComeFundMe'd yourself.
                        </Text>
                    </Section>

                    <Section>
                        <Text>Payment Confirmed</Text>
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
                    </Section>

                    <Section>
                        <Text>
                            This is a voluntary, non-refundable payment.
                        </Text>
                        <Text>
                            This project is for entertainment/satire purposes only.
                        </Text>
                        <Text>
                            © {new Date().getFullYear()} ComeFundMe.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}
