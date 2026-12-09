import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "./components/Nav";

const anton = localFont({
  src: "../public/assets/fonts/anton.woff2",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quello — Faster Ideation, Faster Execution, Faster Results",
  description:
    "Quello is a full-service marketing & branding agency. We turn bold ideas into brands people remember — strategy, identity and campaigns built to move faster.",
  icons: {
    icon: "/assets/brand/favicon-quello.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} h-full antialiased`}>
      <body className="min-h-full"><Nav />{children}</body>
    </html>
  );
}
