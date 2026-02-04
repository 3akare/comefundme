import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ComeFundMe",
  description: "A satire project.",
};

import { DisclosureBar } from "@/components/DisclosureBar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased pt-12">
        <DisclosureBar />
        {children}
      </body>
    </html>
  );
}
