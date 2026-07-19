import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "B2B",
  description: "Production-grade B2B application scaffold"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
