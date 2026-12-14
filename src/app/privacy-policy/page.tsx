import type { Metadata } from "next";
import { BUSINESS } from "../components/site-data";


export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy of Eastern Scrapbuyers to understand how we collect, use and protect information submitted through our website and contact channels.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    type: "website",
    url: "/privacy-policy",
    siteName: "Eastern Scrapbuyers",
    title: "Privacy Policy | Eastern Scrapbuyers",
    description:
      "Read the Privacy Policy of Eastern Scrapbuyers to understand how we collect, use and protect information submitted through our website and contact channels.",
    locale: "en_US",
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#101820] px-5 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-4xl">

        <p className="font-bold uppercase tracking-[0.2em] text-amber-400">
          Legal Information
        </p>

        <h1 className="mt-4 text-3xl font-black sm:text-5xl">
          Privacy Policy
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
              Eastern Scrapbuyers respects your privacy. This Privacy Policy
              explains how we collect, use and handle information when you
              visit our website, contact us or submit a scrap buying enquiry.
              By using our website, you acknowledge this policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              2. Information We Collect
            </h2>
            <p className="mt-3">
              When you contact us or submit an enquiry, we may collect the
              following information:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Your name or company name.</li>
              <li>Phone number and WhatsApp contact details.</li>
              <li>Email address.</li>
              <li>Scrap material type and estimated quantity.</li>
              <li>Pickup location and collection details.</li>
              <li>Photos, documents or links you voluntarily share.</li>
              <li>Other information included in your enquiry.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              3. How We Use Your Information
            </h2>
            <p className="mt-3">
              We may use the information you provide to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Respond to your enquiries and quotation requests.</li>
              <li>Evaluate scrap materials and estimated quantities.</li>
              <li>Discuss collection and transportation arrangements.</li>
              <li>Communicate about quotations and transactions.</li>
              <li>Improve our website and customer communication.</li>
              <li>Meet applicable legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              4. WhatsApp and Third-Party Services
            </h2>
            <p className="mt-3">
              Our website may provide links to WhatsApp, Google Maps and
              other third-party services. When you use these services,
              their respective privacy policies and terms may apply.
              Information sent through WhatsApp is handled by WhatsApp
              according to its own policies.
            </p>
            <p className="mt-3">
              Our enquiry form prepares a WhatsApp message using the
              information you enter. You can review and send that message
              yourself.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              5. Images and Documents
            </h2>
            <p className="mt-3">
              If you share a Google Drive or other public document link,
              please ensure that you are authorized to share the material.
              Anyone with access to a public link may be able to view its
              contents. Avoid sharing confidential documents or sensitive
              personal information unless necessary.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              6. Information Sharing
            </h2>
            <p className="mt-3">
              We do not sell your personal information. We may share
              relevant information with service providers or other parties
              when reasonably necessary to respond to your request, arrange
              a transaction or comply with applicable legal requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              7. Data Security and Retention
            </h2>
            <p className="mt-3">
              We take reasonable steps to handle submitted information
              responsibly. However, no method of online communication or
              electronic storage can be guaranteed to be completely secure.
              Information may be retained for as long as reasonably
              necessary for enquiries, transactions, recordkeeping or
              applicable legal obligations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              8. Your Privacy Choices
            </h2>
            <p className="mt-3">
              You may contact us to ask about the personal information
              you have submitted or request correction or deletion where
              applicable law permits. We may need to retain certain
              information to meet legal or business recordkeeping
              requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              9. External Links
            </h2>
            <p className="mt-3">
              Our website may contain links to external websites. We are
              not responsible for the privacy practices or content of
              websites operated by third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">
              10. Changes to This Policy
            </h2>
            <p className="mt-3">
              We may update this Privacy Policy when our practices or
              applicable requirements change. The updated version will
              be published on this page.
            </p>
          </section>

          <section className="rounded-xl border border-white/10 bg-[#1b2833] p-6">
            <h2 className="text-xl font-bold text-white">
              11. Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about this Privacy Policy, contact
              Eastern Scrapbuyers:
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