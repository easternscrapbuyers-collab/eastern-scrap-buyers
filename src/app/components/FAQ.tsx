
"use client";

import { useState } from "react";
import { faqs, BUSINESS } from "./site-data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-28 bg-[#101820] px-5 py-16 text-white sm:py-20"
    >
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-4xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="badge badge-outline border-amber-500/40 bg-amber-500/10 px-4 py-3 font-bold tracking-wider text-amber-400">
            HELP & INFORMATION
          </span>

          <h2
            id="faq-heading"
            className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl"
          >
            Scrap Buying FAQs in Dammam
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-3 text-lg font-bold text-amber-400"
          >
            الأسئلة الشائعة حول شراء الخردة في الدمام
          </p>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Find answers about metal scrap prices, bulk industrial
            scrap buying, collection services and scrap pickup
            across Dammam and Saudi Arabia's Eastern Province.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-10 space-y-3">

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.q}
                className={`collapse collapse-arrow overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "collapse-open border-amber-500/40 bg-[#1b2833] shadow-lg shadow-black/10"
                    : "collapse-close border-white/10 bg-[#17232d] hover:border-amber-500/30"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="collapse-title flex min-h-0 items-center gap-4 px-5 py-5 pr-12 text-left"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-black transition ${
                      isOpen
                        ? "bg-amber-500 text-[#101820]"
                        : "bg-white/5 text-amber-400"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-6 text-white sm:text-base">
                      {faq.q}
                    </span>

                    <span
                      dir="rtl"
                      lang="ar"
                      className="mt-1.5 block text-xs font-semibold leading-6 text-amber-400 sm:text-sm"
                    >
                      {faq.ar}
                    </span>
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className="collapse-content"
                  hidden={!isOpen}
                >
                  <div className="border-t border-white/10 px-5 pb-5 pt-4 sm:pl-[4.25rem]">
                    <p className="text-sm leading-7 text-slate-300">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

        </div>

        {/* Contact CTA */}
        <div className="mt-10 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-[#1c2b36] to-[#111a22] p-6 text-center sm:p-8">

          <h3 className="text-xl font-black text-white">
            Need a Scrap Quotation?
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Contact Eastern Scrapbuyers for bulk metal and
            industrial scrap enquiries in Dammam.
          </p>

          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get a scrap quotation on WhatsApp"
            className="animated-border whatsapp-border mt-5 w-full sm:w-auto"
          >
            <span>WhatsApp for Quote ↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}
