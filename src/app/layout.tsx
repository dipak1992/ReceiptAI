import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReceiptAI — Smart Receipt Scanner & Tax Deduction Finder",
  description:
    "Scan receipts with AI, auto-categorize expenses, and discover tax deductions you're missing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
