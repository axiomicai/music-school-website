import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kalpanik — Sitar & Sarod Music School | Bay Area, Fremont",
    template: "%s | Kalpanik Music School",
  },
  description:
    "Learn Sitar and Sarod in the authentic guru-shishya tradition. Bay Area Indian classical music school in Fremont, California. Beginner to advanced instruction.",
  keywords: [
    "sitar lessons Fremont",
    "sarod lessons Bay Area",
    "Indian classical music school California",
    "sitar classes near me",
    "Hindustani music Bay Area",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Kalpanik Music School",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="font-[family-name:var(--font-body)] antialiased">
        {children}
      </body>
    </html>
  );
}
