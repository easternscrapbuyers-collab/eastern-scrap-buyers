 import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileContactBar from "./components/MobileContactBar";
import SmoothScroll from "./components/SmoothScroll";

const siteUrl = "https://www.easternscrapbuyers.com";

const TITLE =
  "Eastern Scrapbuyers | Best Scrap Buyer in Dammam, Saudi Arabia";

const DESCRIPTION =
  "Eastern Scrapbuyers buys bulk copper, aluminum, iron, steel, brass, cables, batteries, machinery and industrial scrap in Dammam, Al Khobar, Dhahran, Jubail, Qatif and Al Ahsa, Saudi Arabia.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: TITLE,
    template: "%s | Eastern Scrapbuyers",
  },

  description: DESCRIPTION,
  icons: {
      icon: "/logo-icon.svg",
      shortcut: "/logo-icon.svg",
      apple: "/logo-icon.svg",
    },
  applicationName: "Eastern Scrapbuyers",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Eastern Scrapbuyers",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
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
    "+966579036179",
  ],

address: {
  "@type": "PostalAddress",
  streetAddress: "Industrial Area",
  addressLocality: "Dammam",
  addressRegion: "Eastern Province",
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
  const jsonLd = JSON.stringify(businessJsonLd).replace(
    /</g,
    "\\u003c"
  );

  return (
    <html lang="en">
      <body>
        <SmoothScroll />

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
