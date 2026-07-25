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
  title: "Nivisha Wedding Dance Choreography | Fun & Stress-Free Sangeet & Couple Dances",
  description: "Customized wedding dance choreography for couples, families, and friends. Bhangra, Garba, Bollywood medleys, and couple first dances. Book your consultation with Nivisha today!",
  keywords: ["wedding dance choreography", "sangeet choreography", "first dance lessons", "bhangra choreography", "garba dance teacher", "nivisha choreography"],
  openGraph: {
    title: "Nivisha Wedding Dance Choreography",
    description: "Turn your wedding dance into the most fun part of wedding planning!",
    images: ["/images/hero.jpg"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0f0b17] text-white">{children}</body>
    </html>
  );
}
