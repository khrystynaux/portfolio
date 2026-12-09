import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

/*
 * The site's single typeface: Instrument Sans. To change it, swap this one
 * import (Google font, or next/font/local for licensed files) and keep `variable` as is.
 * Only two weights are used anywhere: 400 (regular) and 600 (semibold).
 */
const sans = Instrument_Sans({
  variable: "--font-family-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khrystyna Arnoldy — UX/Product Designer",
  description:
    "Senior Product Designer specializing in SaaS. Designing for clarity, from first research question to shipped product.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
