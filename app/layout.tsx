import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Golden Age Lodge — A Home for Golden Ages",
    template: "%s | Golden Age Lodge",
  },
  description:
    "Golden Age Lodge is a warm African boutique guesthouse offering comfortable rooms, an outdoor lounge, restaurant, bar, and conference facilities. A home for golden ages.",
  keywords: ["lodge", "guesthouse", "boutique hotel", "Zambia", "accommodation", "conference", "Golden Age Lodge"],
  openGraph: {
    type: "website",
    siteName: "Golden Age Lodge",
    title: "Golden Age Lodge — A Home for Golden Ages",
    description: "A warm African boutique lodge. Feels like home, treated like royalty.",
    images: [
      {
        url: `https://res.cloudinary.com/dkkkwbvsr/image/upload/lodge/hero`,
        width: 1200,
        height: 630,
        alt: "Golden Age Lodge",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
