
import type { Metadata } from "next";
import AboutPage from "../components/AboutPage";


export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Eastern Scrapbuyers, a bulk metal and industrial scrap buyer serving Dammam and the Eastern Province, Saudi Arabia.",
  alternates: {
    canonical: "/about",
  },
};

export default function Page() {
  return <AboutPage />;
}
