import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Woo Young Kyoung - Portfolio",
  description:
    "A structural portfolio for a CSR Project Manager role at Toss, focusing on sustainable frameworks rather than just campaigns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
