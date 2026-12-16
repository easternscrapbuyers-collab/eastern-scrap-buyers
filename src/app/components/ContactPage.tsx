
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { BUSINESS } from "./site-data";

const scrapTypes = [
  "Iron & Steel",
  "Copper",
  "Aluminum",
  "Brass",
  "Metal Cables",
  "Batteries",
  "Transformers",
  "AC & Chillers",
  "Industrial Machinery",
  "Construction & Demolition",
  "Warehouse Scrap",
  "Other Industrial Scrap",
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const message = [
      "Hello Eastern Scrapbuyers, I would like a bulk scrap quotation.",
      "",
      `Company / Name: ${data.get("name")}`,
      `Phone / WhatsApp: ${data.get("phone")}`,
      `Scrap Type: ${data.get("scrapType")}`,
      `Estimated Weight: ${data.get("weight")}`,
      `Site Location: ${data.get("location")}`,
      `Message: ${data.get("message")}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSent(true);
    form.reset();
  }

  return (
    <main className="overflow-hidden bg-[#101820] px-5 py-12 text-white sm:py-16">
      {/* Heading */}
      <div className="mx-auto max-w-6xl text-center">
        <span className="badge badge-outline border-amber-500/30 bg-amber-500/10 px-4 py-3 text-[10px] font-black tracking-[0.2em] text-amber-400">
          CONTACT EASTERN SCRAPBUYERS
        </span>

        <h1 className="mt-4 text-3xl font-black sm:text-5xl">
          Get Your Bulk Scrap{" "}
          <span className="text-amber-400">Quotation</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          Tell us about your scrap materials, estimated quantity and site
          location. Contact our team to discuss pricing and collection.
        </p>
      </div>

      {/* Main content */}
      <div className="mx-auto mt-10 grid max-w-6xl gap-6 lg:grid-cols-5">
        {/* Contact details */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#263541] via-[#1b2833] to-[#111d26] p-5 sm:p-6">
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              GET IN TOUCH
            </p>
            <h2 className="mt-2 text-xl font-black">Contact Information</h2>

            <div className="mt-6 space-y-5">
              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-lg text-amber-400">
                  🏠
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-400">Office & Yard</p>
                  <p className="mt-1 text-sm leading-6 text-white">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-lg text-amber-400">
                  ☎
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-400">Phone</p>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="mt-1 inline-block text-sm font-bold text-white transition hover:text-amber-400"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-lg text-amber-400">
                  ✉
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-400">Email</p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="mt-1 break-all text-sm font-bold text-white transition hover:text-amber-400"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="animated-border whatsapp-border mt-7 w-full"
            >
              <span>Chat on WhatsApp ↗</span>
            </a>
          </div>

          {/* Working hours */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#263541] to-[#111d26] p-5 sm:p-6">
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              WORKING HOURS
            </p>
            <h2 className="mt-2 text-lg font-black">When to Contact Us</h2>

            <div className="mt-5 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <span className="text-sm text-slate-300">
                Saturday – Thursday
              </span>
              <span className="text-right text-xs font-bold text-amber-400">
                7:00 AM – 10:00 PM
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3">
              <span className="text-sm text-slate-300">Friday</span>
              <span className="badge border-0 bg-red-500/10 text-xs font-bold text-red-400">
                Closed
              </span>
            </div>
          </div>
        </div>

        {/* Quotation form */}
        <div className="rounded-2xl border border-amber-400/20 bg-gradient-to-br from-[#263541] via-[#1b2833] to-[#111d26] p-5 sm:p-7 lg:col-span-3">
          <div>
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              BULK SCRAP ENQUIRY
            </p>
            <h2 className="mt-2 text-2xl font-black">
              Request a Quotation
            </h2>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              Complete the details below. Your enquiry will be prepared for
              WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <fieldset className="fieldset">
                <label className="fieldset-legend text-xs text-slate-300">
                  Company / Name *
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="input input-bordered w-full border-white/10 bg-[#101820] text-white placeholder:text-slate-500 focus:border-amber-400"
                />
              </fieldset>

              <fieldset className="fieldset">
                <label className="fieldset-legend text-xs text-slate-300">
                  Phone / WhatsApp *
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="+966..."
                  className="input input-bordered w-full border-white/10 bg-[#101820] text-white placeholder:text-slate-500 focus:border-amber-400"
                />
              </fieldset>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <fieldset className="fieldset">
                <label className="fieldset-legend text-xs text-slate-300">
                  Scrap Type *
                </label>
                <select
                  name="scrapType"
                  required
                  defaultValue=""
                  className="select select-bordered w-full border-white/10 bg-[#101820] text-white focus:border-amber-400"
                >
                  <option value="" disabled>
                    Select scrap type
                  </option>
                  {scrapTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </fieldset>

              <fieldset className="fieldset">
                <label className="fieldset-legend text-xs text-slate-300">
                  Estimated Weight *
                </label>
                <select
                  name="weight"
                  required
                  defaultValue=""
                  className="select select-bordered w-full border-white/10 bg-[#101820] text-white focus:border-amber-400"
                >
                  <option value="" disabled>
                    Select quantity
                  </option>
                  <option>1–5 Tons</option>
                  <option>5–20 Tons</option>
                  <option>20–100 Tons</option>
                  <option>100+ Tons</option>
                </select>
              </fieldset>
            </div>

            <fieldset className="fieldset">
              <label className="fieldset-legend text-xs text-slate-300">
                Site Location *
              </label>
              <input
                name="location"
                type="text"
                required
                placeholder="e.g. Dammam Industrial Area"
                className="input input-bordered w-full border-white/10 bg-[#101820] text-white placeholder:text-slate-500 focus:border-amber-400"
              />
            </fieldset>

            <fieldset className="fieldset">
              <label className="fieldset-legend text-xs text-slate-300">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Describe your scrap materials or collection requirements..."
                className="textarea textarea-bordered w-full border-white/10 bg-[#101820] text-white placeholder:text-slate-500 focus:border-amber-400"
              />
            </fieldset>

            <p className="text-[11px] text-slate-400">
              Minimum enquiry quantity: 1 ton. Photos can be shared directly
              through WhatsApp.
            </p>

            <button
              type="submit"
              className="btn h-12 w-full border-amber-400 bg-amber-500 text-sm font-black text-[#101820] hover:border-amber-300 hover:bg-amber-400"
            >
              Send Enquiry on WhatsApp ↗
            </button>

            {sent && (
              <p role="status" className="text-center text-xs text-green-400">
                WhatsApp enquiry prepared. Complete sending in WhatsApp.
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl text-center">
        <Link
          href="/"
          className="text-sm font-bold text-slate-400 transition hover:text-amber-400"
        >
          ← Back to Homepage
        </Link>
      </div>
    </main>
  );
}
