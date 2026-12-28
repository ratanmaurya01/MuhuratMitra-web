
import "./globals.css";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import {
  Fraunces,
  DM_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import Providers from "./providers";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const notoSans = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hindi",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://muhuratmitra.com"
  ),
  title: {
    default: "MuhuratMitra — Daily Panchang, Muhurat & Pandit Booking",
    template: "%s | MuhuratMitra",
  },
  description:
    "Discover daily Panchang, auspicious Muhurat, Hindu festivals, pujas, and trusted Pandits with MuhuratMitra.",
  applicationName: "MuhuratMitra",
  keywords: [
    "MuhuratMitra",
    "Panchang",
    "Shubh Muhurat",
    "Book Pandit",
    "Hindu Festivals",
    "Vrat",
    "Puja Booking",
    "Vedic Astrology",
  ],
  openGraph: {
    type: "website",
    siteName: "MuhuratMitra",
    title: "MuhuratMitra — Daily Panchang, Muhurat & Pandit Booking",
    description:
      "Discover daily Panchang, auspicious Muhurat, Hindu festivals, pujas, and trusted Pandits with MuhuratMitra.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MuhuratMitra — Daily Panchang, Muhurat & Pandit Booking",
    description:
      "Discover daily Panchang, auspicious Muhurat, Hindu festivals, pujas, and trusted Pandits with MuhuratMitra.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body
        className={`
          ${fraunces.variable}
          ${dmSans.variable}
          ${notoSans.variable}
          min-h-screen bg-background text-foreground antialiased
        `}
      >
        <Providers>
          <Suspense
            fallback={
              <div className="h-20 w-full border-b border-border bg-background" />
            }
          >
            <Navbar />
          </Suspense>

          <main className="w-full">
            <Suspense
              fallback={
                <div className="min-h-[50vh] bg-background" />
              }
            >
              {children}
            </Suspense>
          </main>
        </Providers>
      </body>
    </html>
  );
}
