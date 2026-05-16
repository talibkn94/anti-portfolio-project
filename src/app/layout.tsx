import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Talib Mohammad — Senior Backend Infrastructure & Fintech Engineer",
  description:
    "Engineering scalable fintech and streaming infrastructures for modern digital platforms. 4+ years building production-grade microservices, payment systems, and OTT platforms.",
  keywords: [
    "Backend Engineer",
    "Fintech",
    "Java",
    "Spring Boot",
    "Microservices",
    "Payment Infrastructure",
    "OTT Streaming",
    "AWS",
    "System Design",
  ],
  openGraph: {
    title: "Talib Mohammad — Senior Backend Infrastructure & Fintech Engineer",
    description:
      "Engineering scalable fintech and streaming infrastructures for modern digital platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
