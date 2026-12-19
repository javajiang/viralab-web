import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://viralab.video"),
  title: {
    default: "Viralab — AI Video Generator for Viral Content",
    template: "%s | Viralab",
  },
  description:
    "Discover rising TikTok trends, analyze viral videos, and recreate them with an AI video generator for your character, brand, or product.",
  keywords: [
    "AI video generator",
    "viral video generator",
    "TikTok video generator",
    "AI video ad generator",
    "product video generator",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Viralab — Discover and Recreate Viral Videos",
    description:
      "Find rising video trends, analyze what makes them work, and create an original version with AI.",
    url: "/",
    siteName: "Viralab",
  },
  twitter: {
    card: "summary_large_image",
    title: "Viralab — AI Video Generator for Viral Content",
    description: "Discover, analyze, and recreate rising video trends with AI.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}
