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
  metadataBase: new URL("https://agentic-3d6c3150.vercel.app"),
  title: "Motivation Niche Opportunity Lab",
  description:
    "Interactive analyst-grade toolkit to identify profitable, low-competition motivational speech niches for YouTube creators.",
  openGraph: {
    title: "Motivation Niche Opportunity Lab",
    description:
      "Analyze competition, CPM potential, and micro-niches to launch a winning motivational speech channel.",
    url: "https://agentic-3d6c3150.vercel.app",
    siteName: "Motivation Niche Opportunity Lab",
  },
  twitter: {
    card: "summary_large_image",
    title: "Motivation Niche Opportunity Lab",
    description:
      "Pinpoint profitable, low-competition motivational speech niches grounded in analyst-grade research.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
