import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ComeFundMe",
  description: "A satire project.",
};

import { DisclosureBar } from "@/components/DisclosureBar";
import { Footer } from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DisclosureBar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
