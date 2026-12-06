import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

// Display face: Poppins — geometric, confident, reads well at large sizes
// for headlines even on slow mobile connections (small font-file footprint
// compared to a full editorial serif family).
const fontDisplay = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Body face: Inter — high legibility at small sizes, wide language support,
// and a variable-width metric that keeps mobile layouts compact.
const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pangasinan Heritage Digital Showcase",
  description:
    "Discover Pangasinan's most iconic heritage sites — from Alaminos' Hundred Islands to Bolinao's lighthouse and Balungao's hot springs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body>
        {/* WCAG 2.1 AA (2.4.1 Bypass Blocks): lets keyboard/screen-reader
            users jump straight past the nav on every page. */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
