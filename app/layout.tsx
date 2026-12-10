import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const anton = localFont({
  src: "../public/assets/fonts/anton.woff2",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

// Sweet-Tape type system: condensed extra-bold display, Inter Tight body, handwritten accents.
// futura-pt-condensed (Adobe Fonts) is first in the stack in st.css; Barlow Condensed is the free stand-in.
const head = localFont({
  src: [
    { path: "../public/assets/fonts/barlow-condensed-latin-600-normal.woff2", weight: "600" },
    { path: "../public/assets/fonts/barlow-condensed-latin-700-normal.woff2", weight: "700" },
    { path: "../public/assets/fonts/barlow-condensed-latin-800-normal.woff2", weight: "800" },
    { path: "../public/assets/fonts/barlow-condensed-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font-st-head",
  display: "swap",
});
const body = localFont({
  src: "../public/assets/fonts/inter-tight-latin-wght-normal.woff2",
  variable: "--font-st-body",
  weight: "100 900",
  display: "swap",
});
const hand = localFont({
  src: "../public/assets/fonts/nothing-you-could-do-latin-400-normal.woff2",
  variable: "--font-st-hand",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quello — Faster Ideation, Faster Execution, Faster Results",
  description:
    "Quello is a full-service marketing & branding agency in Mumbai. Strategy, branding, creative, digital marketing and consulting that elevate your brand.",
  icons: {
    icon: "/assets/brand/favicon-quello.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${head.variable} ${body.variable} ${hand.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
