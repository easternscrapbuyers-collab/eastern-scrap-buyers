
"use client";

import type { FormEvent } from "react";
import { BUSINESS } from "./site-data";

const scrapTypes = [
  "Iron & Steel Scrap",
  "Copper Scrap",
  "Aluminum Scrap",
  "Brass Scrap",
  "Metal Cables",
  "Battery Scrap",
  "Transformer Scrap",
  "AC & Chiller Units",
  "Industrial Machinery",
  "Construction & Demolition Scrap",
  "Warehouse Waste",
  "Other Industrial Scrap",
];

const weightOptions = [
  "1–5 Tons",
  "5–20 Tons",
  "20–100 Tons",
  "100+ Tons",
];

const contactItems = [
  {
    icon: "🏠",
    title: "Office & Yard",
    value: BUSINESS.address,
  },
  {
    icon: "☎",
    title: "Phone / WhatsApp",
    value: BUSINESS.phone,
  },
  {
    icon: "✉",
    title: "Email Address",
    value: BUSINESS.email,
  },
];

export default function ContactSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const message = `
BULK SCRAP VALUATION REQUEST
----------------------------

Company / Name: ${data.get("name")}
Phone / WhatsApp: ${data.get("phone")}
Scrap Type: ${data.get("scrapType")}
Estimated Weight: ${data.get("quantity")}
Site Location: ${data.get("location")}

Message:
${data.get("details") || "No additional details"}

Minimum Quantity: 1 Ton
    `.trim();

    const whatsappURL = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-28 overflow-hidden bg-[#101820] px-5 py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="badge badge-outline border-amber-500/40 bg-amber-500/10 px-4 py-3 font-bold tracking-[0.18em] text-amber-400">
            BULK SCRAP ENQUIRIES
          </span>

          <h2
            id="contact-heading"
            className="mt-5 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl"
          >
            Get Your{" "}
            <span className="bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
              Bulk Scrap Quote
            </span>
            <br className="hidden sm:block" /> Today
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-4 text-base font-bold text-amber-400 sm:text-lg"
          >
            احصل على عرض سعر للخردة بالكميات الكبيرة
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Tell us about your scrap materials, estimated quantity and
            site location. Our team will discuss your quotation and
            collection arrangements.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/[0.06] px-4 py-2 text-xs font-bold text-amber-300">
            <span>⚖</span>
            Bulk & Industrial Loads Only · Minimum 1 Ton
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid items-stretch gap-6 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-[#202e39] via-[#1b2833] to-[#111c25] p-6 shadow-2xl shadow-black/20 sm:p-8 lg:col-span-2">

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/[0.08] blur-3xl" />

            <div className="relative">
              <span className="text-xs font-black tracking-[0.2em] text-amber-400">
                GET IN TOUCH
              </span>

              <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                Contact Information
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Contact Eastern Scrapbuyers for bulk metal scrap,
                industrial scrap collection and dismantling enquiries
                across Dammam and the Eastern Province.
              </p>

              <div className="my-7 h-px bg-gradient-to-r from-amber-500/50 via-white/10 to-transparent" />

              <div className="space-y-6">
                {contactItems.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-lg">
                      {item.icon}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {item.title}
                      </p>

                      {item.title === "Phone / WhatsApp" ? (
                        <a
                          href={`tel:${BUSINESS.phone}`}
                          className="mt-1 block text-sm font-bold text-white transition hover:text-amber-400"
                        >
                          {item.value}
                        </a>
                      ) : item.title === "Email Address" ? (
                        <a
                          href={`mailto:${BUSINESS.email}`}
                          className="mt-1 block break-all text-sm font-semibold text-slate-300 transition hover:text-amber-400"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm leading-6 text-slate-300">
                          {item.value}
                        </p>
                      )}

                      {item.title === "Phone / WhatsApp" && (
                        <a
                          href={`https://wa.me/${BUSINESS.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-2 text-xs font-bold text-green-400 transition hover:text-green-300"
                        >
                          WhatsApp Us <span>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Working Hours */}
              <div className="mt-8 rounded-xl border border-white/10 bg-[#101820]/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-lg">
                      ◷
                    </span>
                    <div>
                      <h4 className="text-sm font-black text-white">
                        Working Hours
                      </h4>
                      <p className="text-xs text-slate-500">
                        ساعات العمل
                      </p>
                    </div>
                  </div>

                  <span className="badge border border-green-500/20 bg-green-500/10 text-green-400">
                    6 Days
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <p className="text-sm font-bold text-white">
                      Saturday – Thursday
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      السبت – الخميس
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-black text-green-400">
                      7 AM – 10 PM
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      Open
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3">
                  <div>
                    <p className="text-sm font-bold text-white">Friday</p>
                    <p className="mt-1 text-xs text-slate-500">الجمعة</p>
                  </div>

                  <span className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-bold text-red-400">
                    Closed
                  </span>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="animated-border whatsapp-border mt-6 w-full"
              >
                <span>Chat With Our Team ↗</span>
              </a>
            </div>
          </div>

          {/* Quotation Form */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1b2833] shadow-2xl shadow-black/20 lg:col-span-3">

            <div className="border-b border-white/10 bg-white/[0.02] px-5 py-6 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-xl">
                  📋
                </div>

                <div>
                  <h3 className="text-xl font-black text-white">
                    Request a Scrap Quotation
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Fill in your details to contact us through WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-5 sm:p-8"
            >
              {/* Name & Phone */}
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="form-control w-full">
                  <span className="label-text mb-2 text-xs font-bold text-slate-300">
                    Company / Name *
                  </span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name or company"
                    required
                    className="input input-bordered h-12 w-full border-white/10 bg-[#101820] text-sm text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none"
                  />
                </label>

                <label className="form-control w-full">
                  <span className="label-text mb-2 text-xs font-bold text-slate-300">
                    Phone / WhatsApp *
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+966 5XXXXXXXX"
                    required
                    className="input input-bordered h-12 w-full border-white/10 bg-[#101820] text-sm text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none"
                  />
                </label>
              </div>

              {/* Scrap Type & Weight */}
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="form-control w-full">
                  <span className="label-text mb-2 text-xs font-bold text-slate-300">
                    Scrap Type *
                  </span>
                  <select
                    name="scrapType"
                    defaultValue=""
                    required
                    className="select select-bordered h-12 w-full border-white/10 bg-[#101820] text-sm text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="" disabled>
                      Select material
                    </option>
                    {scrapTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-control w-full">
                  <span className="label-text mb-2 text-xs font-bold text-slate-300">
                    Estimated Weight *
                  </span>
                  <select
                    name="quantity"
                    defaultValue=""
                    required
                    className="select select-bordered h-12 w-full border-white/10 bg-[#101820] text-sm text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="" disabled>
                      Select quantity
                    </option>
                    {weightOptions.map((weight) => (
                      <option key={weight} value={weight}>
                        {weight}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Location */}
              <label className="form-control w-full">
                <span className="label-text mb-2 text-xs font-bold text-slate-300">
                  Site Location *
                </span>
                <input
                  type="text"
                  name="location"
                  placeholder="Dammam, Jubail, Khobar..."
                  required
                  className="input input-bordered h-12 w-full border-white/10 bg-[#101820] text-sm text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none"
                />
              </label>

              {/* Message */}
              <label className="form-control w-full">
                <span className="label-text mb-2 text-xs font-bold text-slate-300">
                  Message / Additional Details
                </span>
                <textarea
                  name="details"
                  rows={4}
                  placeholder="Describe your scrap condition, quantity, photos link or dismantling requirements..."
                  className="textarea textarea-bordered min-h-28 w-full border-white/10 bg-[#101820] text-sm leading-6 text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none"
                />
              </label>

              {/* Minimum Quantity */}
              <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3">
                <span className="text-lg text-amber-400">⚖</span>
                <div>
                  <p className="text-xs font-black text-amber-300">
                    Bulk & Industrial Loads Only
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    We accept bulk enquiries with a minimum quantity of 1 ton.
                  </p>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn h-13 w-full border-0 bg-gradient-to-r from-amber-500 to-yellow-400 text-sm font-black text-[#101820] shadow-lg shadow-amber-500/10 transition duration-300 hover:scale-[1.01] hover:from-amber-400 hover:to-yellow-300"
              >
                Send Quotation Request on WhatsApp ↗
              </button>

              <p className="text-center text-[11px] leading-5 text-slate-500">
                Your enquiry will open in WhatsApp. Review the message and press Send.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
