import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "AETHER | Luxury Electric Hypercars",
  description: "Experience AETHER—engineered beyond reason. Discover advanced aerodynamics, zero-emission high performance, and bespoke handcrafted luxury. Book your private test drive.",
  authors: [{ name: "AETHER Dynamics" }],
  keywords: ["hypercar", "electric supercar", "luxury car", "Aether Dynamics", "luxury electric vehicle"],
  openGraph: {
    title: "AETHER | Luxury Electric Hypercars",
    description: "Experience AETHER—engineered beyond reason. Bespoke craftsmanship meets electric hyper-performance.",
    url: "https://aether-hypercars.com",
    siteName: "AETHER Dynamics",
    images: [
      {
        url: "/images/hero_car.png",
        width: 1200,
        height: 630,
        alt: "AETHER Hypercar",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorantGaramond.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-obsidian-dark text-white flex flex-col font-sans">
        {/* Subtle noise grain for organic premium look */}
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
