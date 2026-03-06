import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
// here is one comment
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salah Haciakil - Creator • Developer • Dreamer",
  description: "Connect with Salah Haciakil on social media",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
