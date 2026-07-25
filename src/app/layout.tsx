import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Satrang Dance by Navisha | Wedding & Sangeet Dance Choreography",
  description: "Satrang Dance by Navisha - Bespoke wedding dance choreography for couples, families, and friends. Creating effortless, joyful first dances and Sangeet celebrations.",
  keywords: ["Satrang Dance", "Navisha Choreography", "wedding dance choreography", "sangeet choreography", "bhangra choreography", "garba dance teacher"],
  openGraph: {
    title: "Satrang Dance by Navisha | Wedding Dance Choreography",
    description: "Dancing into your forever with seven colors of joy, confidence, and family love.",
    images: ["/images/satrang_logo.png"],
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
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAF6F0] text-[#2C221E] selection:bg-[#C59B27] selection:text-white">
        {children}
      </body>
    </html>
  );
}
