import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Aldworth Collection — Case Study | Avorria",
  description:
    "How Avorria transformed The Aldworth Collection's digital presence, increasing direct bookings by 68% in 90 days.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-deep-charcoal text-cream font-jost noise-overlay">
        {children}
      </body>
    </html>
  );
}
