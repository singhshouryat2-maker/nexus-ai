import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CursorGlow from "@/components/CursorGlow";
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
  title: "NexusAI — Ship AI products at the speed of thought",
  description:
    "One API for every frontier model. Sub-12ms routing, automatic failover, and observability built in. From prototype to planet-scale without touching infrastructure.",
  keywords: [
    "AI platform",
    "LLM API",
    "model routing",
    "AI infrastructure",
    "machine learning",
    "MLOps",
  ],
  openGraph: {
    title: "NexusAI — Ship AI products at the speed of thought",
    description:
      "One API for every frontier model. Sub-12ms routing, automatic failover, and observability built in.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="noise-overlay flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[3000] focus:rounded-lg focus:bg-indigo-500 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
