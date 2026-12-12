import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { restaurant } from "@/lib/restaurant";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${restaurant.name} | Colombian Food in Pullman, WA`,
  description: `${restaurant.tagline}. ${restaurant.description}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
