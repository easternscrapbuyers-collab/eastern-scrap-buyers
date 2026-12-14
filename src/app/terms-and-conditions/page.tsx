import type { Metadata } from "next";
import { BUSINESS } from "../components/site-data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Terms and Conditions for using Eastern Scrapbuyers' website, requesting scrap quotations and arranging scrap collection.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    type: "website",
    url: "/terms-and-conditions",
    siteName: "Eastern Scrapbuyers",
    title: "Terms & Conditions | Eastern Scrapbuyers",
    description:
      "Read the Terms and Conditions for using Eastern Scrapbuyers' website, requesting scrap quotations and arranging scrap collection.",
    locale: "en_US",
  },
};

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-[#101820] px-5 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-4xl">

        <p className="font-bold uppercase tracking-[0.2em] text-amber-400">
          Legal Information
        </p>

        <h1 className="mt-4 text-3xl font-black sm:text-5xl">
          Terms & Conditions
        </h1>

        <p className="mt-4 text-sm text-slate-400">
          Website: Eastern Scrapbuyers
        </p>

        <div className="mt-10 space-y-8 text-sm leading-8 text-slate-300 sm:text-base">

          <section>
            <h2 className="text-xl font-bold text-white">
              1. Introduction
            </h2>
            <p className="mt-3">
              These Terms and Conditions apply to your use of the Eastern
              Scrapbuyers website. By accessing this website or submitting
              an enquiry, you agree to these terms. If you do not agree,
              please do not use the website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              2. Our Services
            </h2>
            <p className="mt-3">
              Eastern Scrapbuyers handles enquiries for the purchase of
              various scrap materials and industrial assets, which may
              include:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Iron and steel scrap.</li>
              <li>Copper, aluminum and brass.</li>
              <li>Cables and electrical wires.</li>
              <li>Batteries and electronic scrap.</li>
              <li>Industrial machinery and equipment.</li>
              <li>AC units, chillers and transformers.</li>
              <li>Construction, demolition and warehouse scrap.</li>
              <li>Selected commercial and industrial waste materials.</li>
            </ul>
            <p className="mt-3">
              The acceptance of any material is subject to evaluation,
              applicable requirements and mutual agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              3. Quotations and Scrap Prices
            </h2>
            <p className="mt-3">
              Scrap quotations may depend on material category, grade,
              quality, condition, quantity, sorting, location and current
              market conditions.
            </p>
            <p className="mt-3">
              Prices displayed or discussed during an initial enquiry
              are not a final transaction price unless confirmed by
              both parties. A final quotation may be revised if the
              actual material differs from the information provided.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              4. Material Information and Evaluation
            </h2>
            <p className="mt-3">
              Customers should provide accurate information about the
              material type, estimated quantity, condition and pickup
              location. Photos and documents may help with an initial
              assessment, but an inspection or weighing may be required
              before a final agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              5. Collection and Transportation
            </h2>
            <p className="mt-3">
              Collection arrangements depend on location, material type,
              quantity, access, loading requirements and availability.
              Collection dates, transportation responsibilities and
              related arrangements must be agreed upon before collection.
            </p>
            <p className="mt-3">
              Customers should provide safe and reasonable access to
              the materials and inform us about any site restrictions
              or special handling requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              6. Weighing and Payment
            </h2>
            <p className="mt-3">
              Where weighing is required, the applicable weighing
              arrangements and accepted weight should be discussed
              between the parties. Payment method, amount and timing
              must be agreed upon before completing the transaction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              7. Ownership and Legal Compliance
            </h2>
            <p className="mt-3">
              Customers must have the legal right and authority to sell
              or transfer the scrap materials they offer. Materials
              must not be stolen, unlawfully obtained or restricted
              from sale or transfer.
            </p>
            <p className="mt-3">
              Customers are responsible for providing any required
              permissions, ownership documents or site approvals.
              All transactions are subject to applicable laws and
              regulations in Saudi Arabia.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              8. Enquiry Form and Communication
            </h2>
            <p className="mt-3">
              Information submitted through our enquiry form is used
              to prepare a WhatsApp enquiry message. You are responsible
              for reviewing the information and choosing whether to
              send it.
            </p>
            <p className="mt-3">
              Submitting an enquiry does not automatically create a
              purchase contract or guarantee collection, acceptance
              of materials or a particular price.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              9. Website Content and Availability
            </h2>
            <p className="mt-3">
              We aim to keep website information accurate and available,
              but we do not guarantee that all content is complete,
              error-free or available at all times. Service information,
              images and descriptions are provided for general
              informational purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              10. Third-Party Links
            </h2>
            <p className="mt-3">
              Our website may link to third-party platforms such as
              WhatsApp and Google Maps. We do not control their services,
              content, availability or terms of use.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              11. Limitation of Liability
            </h2>
            <p className="mt-3">
              To the extent permitted by applicable law, Eastern
              Scrapbuyers is not responsible for losses arising from
              reliance on general website information, temporary website
              interruptions or third-party services. Nothing in these
              terms excludes liability that cannot legally be excluded.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              12. Changes to These Terms
            </h2>
            <p className="mt-3">
              We may update these Terms and Conditions when necessary.
              Updated terms will be published on this page. Continued
              use of the website after an update means you acknowledge
              the revised terms, subject to applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              13. Applicable Law
            </h2>
            <p className="mt-3">
              These terms are intended to operate subject to the
              applicable laws and regulations of the Kingdom of
              Saudi Arabia. Any dispute will be handled by the
              competent authorities or courts as applicable.
            </p>
          </section>

          <section className="rounded-xl border border-white/10 bg-[#1b2833] p-6">
            <h2 className="text-xl font-bold text-white">
              14. Contact Information
            </h2>
            <p className="mt-3">
              For questions about these Terms and Conditions,
              contact Eastern Scrapbuyers:
            </p>
            <div className="mt-4 space-y-2">
              <p>
                Email:{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-semibold text-amber-400 hover:text-amber-300"
                >
                  {BUSINESS.email}
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href={`tel:${BUSINESS.phone2}`}
                  className="font-semibold text-amber-400 hover:text-amber-300"
                >
                  {BUSINESS.phone2}
                </a>
              </p>
              <p>Address: {BUSINESS.address}</p>
            </div>
          </section>

        </div>

        <a
          href="/"
          className="mt-10 inline-flex rounded-lg bg-amber-500 px-6 py-3 font-bold text-[#101820] transition hover:bg-amber-400"
        >
          ← Back to Home
        </a>
      </div>
    </main>
  );
}