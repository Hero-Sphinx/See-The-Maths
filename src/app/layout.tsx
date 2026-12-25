import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Shantell_Sans } from "next/font/google";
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
    <html lang="en" className={`${body.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
