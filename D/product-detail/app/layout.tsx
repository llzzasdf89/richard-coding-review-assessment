import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arcline — Pro Wireless Headphones",
  description: "Product detail page for the Arcline Pro Wireless Headphones.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
