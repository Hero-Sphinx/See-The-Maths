import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Shantell_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

// Atkinson Hyperlegible: designed for readability (clear letter shapes, e.g. l / I / 1 differ). Used for all body text.
const body = Atkinson_Hyperlegible({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-body" });
// Shantell Sans: a legible handwritten face, like notes in a maths notebook. Headings and big numbers only.
const hand = Shantell_Sans({ subsets: ["latin"], variable: "--font-hand", weight: ["500", "700", "800"] });

export const metadata: Metadata = {
  title: "See the Math",
  description: "Short, interactive, visual maths lessons designed with ADHD learners in mind.",
};

export const viewport: Viewport = { themeColor: "#0b6b4b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: /intro-seen.js may add data-intro-seen to <html> before React loads.
    <html lang="en" className={`${body.variable} ${hand.variable}`} suppressHydrationWarning>
      <body>
        <Script src="/intro-seen.js" strategy="beforeInteractive" />
        {children}
        {/* Vercel Web Analytics: anonymous, cookieless page-view counts. No personal data, no learner answers. */}
        <Analytics />
      </body>
    </html>
  );
}
