import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileContactBar from "./components/MobileContactBar";

const siteUrl = "https://www.easternscrapbuyers.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Eastern Scrapbuyers | Best Scrap Buyer in Dammam, Saudi Arabia",
    template: "%s | Eastern Scrapbuyers",
  },

  description:
    "Eastern Scrapbuyers buys bulk iron, steel, copper, aluminum, brass, cables, batteries, machinery and industrial scrap in Dammam, Al Khobar, Dhahran, Jubail, Qatif and Al Ahsa, Saudi Arabia.",

  applicationName: "Eastern Scrapbuyers",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Eastern Scrapbuyers",
    title:
      "Eastern Scrapbuyers | Industrial & Commercial Scrap Buyer in Dammam",
    description:
      "Bulk metal scrap buying and collection enquiries in Dammam and Saudi Arabia's Eastern Province.",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Eastern Scrapbuyers | Scrap Buyer in Dammam",
    description:
      "Bulk industrial and commercial metal scrap buyer in Dammam, Saudi Arabia.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Eastern Scrapbuyers",
  url: siteUrl,
  email: "easternscrapbuyers@gmail.com",

  telephone: [
    "+966578470795",
    "+966541818766",
  ],

  address: {
    "@type": "PostalAddress",
    streetAddress: "C3P3+P9G, Al Athir",
    addressLocality: "Dammam",
    postalCode: "32248",
    addressCountry: "SA",
  },

  areaServed: [
    "Dammam",
    "1st Industrial Area",
    "2nd Industrial Area",
    "3rd Industrial Area",
    "Al Jubail",
    "Ras Al Khair",
    "Al Khobar",
    "Dhahran",
    "Saudi Aramco",
    "Al Hasa",
    "Jafurah Project",
    "Hafar Al Batin",
    "Nairyah",
    "Munifa",
    "Al Khafji",
    "Mina Port",
    "Abqaiq",
    "Half Moon Bay",
    "Al Qatif",
    "Safwa",
    "Al Hofuf",
    "Ras Tanura",
    "Riyadh",
  ],

  description:
    "Industrial and commercial scrap buyer purchasing bulk metal scrap in Dammam and the Eastern Province of Saudi Arabia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const jsonLd = JSON.stringify(businessJsonLd).replace(/</g, "\\u003c");

  return (
    <html lang="en">
      <body>
        <Header />

        {children}

        <Footer />

        <MobileContactBar />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd,
          }}
        />
      </body>
    </html>
  );
}