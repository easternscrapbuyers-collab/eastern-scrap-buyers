"use client";

import { useState } from "react";
import { faqs } from "./site-data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-28 bg-[#101820] px-5 py-20 text-white"
    >
      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <div className="text-center">

          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-3 text-lg font-semibold text-amber-400"
          >
            الأسئلة الشائعة
          </p>

          <p className="mt-5 leading-8 text-slate-300">
            Got questions about our scrap buying and recycling services
            in Dammam? Find quick answers below.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={faq.q}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#1b2833] transition duration-300 hover:border-amber-500/50"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/[0.04]"
                >
                  <span className="min-w-0">
                    <span className="block font-bold leading-6 text-white">
                      {faq.q}
                    </span>

                    <span
                      dir="rtl"
                      lang="ar"
                      className="mt-2 block text-sm font-semibold text-amber-400"
                    >
                      {faq.ar}
                    </span>
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-xl font-bold text-amber-400">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-white/10 bg-[#15212b] px-5 py-5 text-sm leading-7 text-slate-300">
                    {faq.a}
                  </div>
                )}
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}