import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rayz Cosmetics Creative Lab",
  description:
    "Emotionally intelligent, aspirational-luxury ad creative system for Rayz Cosmetics. Crafted for Gen Z and Millennial beauty lovers.",
  openGraph: {
    title: "Rayz Cosmetics Creative Lab",
    description:
      "Discover multi-format ad concepts tailored to trend-conscious urban audiences seeking premium vegan beauty rituals.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rayz Cosmetics Creative Lab",
    description:
      "Modular campaign storytelling, palette guidance, and motion prompts designed for sustainable beauty seekers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        data-brand="rayz-cosmetics"
      >
        {children}
      </body>
    </html>
  );
}
