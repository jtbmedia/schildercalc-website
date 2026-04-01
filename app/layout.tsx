import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SchilderCalc — Calculatiesoftware voor schilders",
  description:
    "Maak professionele offertes in minuten. Calculeer op basis van OHD-normen, genereer PDF offertes en laat klanten digitaal akkoord geven.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="font-body bg-surface text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
