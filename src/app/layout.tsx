import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "T. Lenard Plumbing & Drain Inc. — 24/7 Plumber in Murfreesboro, TN",
  description:
    "Trusted plumbing services in Murfreesboro, TN. Emergency plumbing, drain cleaning, water heater repair, leak detection, and more. Available 24/7. Call (615) 904-4046.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: "T. Lenard Plumbing & Drain Inc.",
    telephone: "+1-615-904-4046",
    address: {
      "@type": "PostalAddress",
      streetAddress: "206 Crenshaw Dr",
      addressLocality: "Murfreesboro",
      addressRegion: "TN",
      postalCode: "37128",
      addressCountry: "US",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "47",
    },
    areaServed: {
      "@type": "City",
      name: "Murfreesboro",
    },
  };

  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-dark-bg text-off-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
