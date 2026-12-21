import type { Metadata } from "next";
import { Big_Shoulders, Jost } from "next/font/google";
import { restaurant } from "@/lib/restaurant";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

// Variable optical size: big headlines get the Display cut automatically.
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: `${restaurant.name} | Colombian Food in Pullman, WA`,
  description: `${restaurant.tagline}. ${restaurant.description}`,
};

// Hides the hero until the entrance animation starts. Skipped for reduced motion,
// and lifted after 3 s regardless so a failed script can never hide the page.
const motionGuard = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.classList.add("motion-pending");setTimeout(function(){d.classList.remove("motion-pending")},3000)}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGuard }} />
      </head>
      <body className={`${jost.variable} ${bigShoulders.variable} antialiased`}>{children}</body>
    </html>
  );
}
