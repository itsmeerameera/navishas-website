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
  title: "Satrang Dance by Navisha | Punjabi, Bollywood & Garba Wedding Choreographer",
  description: "Satrang Dance by Navisha offers bespoke Punjabi, Bollywood, Bhangra & Garba wedding dance choreography for couples, Sangeet & family routines across the Bay Area & virtually.",
  keywords: [
    "Satrang Dance", "Navisha choreography", "wedding dance choreographer", "Punjabi wedding dance",
    "Bollywood choreography", "first dance lessons", "sangeet choreographer", "jago choreography",
    "Garba dance teacher", "Indian wedding dance", "South Asian wedding choreographer"
  ],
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
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Satrang Dance by Navisha",
    "image": "https://satrangdance.com/images/satrang_logo.png",
    "description": "Bespoke Punjabi, Bollywood, Bhangra & Garba wedding dance choreography for couples, families, and Sangeet celebrations.",
    "priceRange": "$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "25",
      "bestRating": "5"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Wedding Dance Choreography Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Couple First Dance Choreography",
            "description": "Personalized first dance choreography for bride & groom."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Sangeet & Family Group Choreography",
            "description": "High-energy Bhangra, Bollywood & Garba routines for families and squads."
          }
        }
      ]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How far in advance should I book wedding choreography with Satrang Dance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "3 months ahead is recommended for music selection, choreography crafting, and comfortable practice without feeling rushed."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need prior dance experience to work with Satrang Dance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not at all. Everything is custom built around your comfort level to make you feel confident and joyful."
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#FAF6F0] text-[#2C221E] selection:bg-[#C59B27] selection:text-white">
        {children}
      </body>
    </html>
  );
}
