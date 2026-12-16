
import type { Metadata } from "next";
import ContactPage from "../components/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Eastern Scrapbuyers for bulk metal and industrial scrap quotations in Dammam and Eastern Province, Saudi Arabia.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Page() {
  return <ContactPage />;
}
