import type { Metadata } from "next";
import { Fraunces, Newsreader, Caveat, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
});

import { siteContent } from "@/data/contenttttt";

export const metadata: Metadata = {
  title: `Happy New Year, ${siteContent.herName} · ${siteContent.targetYear - 1} → ${siteContent.targetYear}`,
  description: `A little corner of the internet for ${siteContent.herName} — her photos, our memories, letters for later, and wishes for the new year.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${newsreader.variable} ${caveat.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
