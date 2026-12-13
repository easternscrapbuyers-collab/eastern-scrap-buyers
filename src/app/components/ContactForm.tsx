"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { BUSINESS } from "./site-data";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const email = String(data.get("email") || "");
    const scrapType = String(data.get("scrapType") || "");
    const imageLink = String(data.get("imageLink") || "");
    const details = String(data.get("details") || "");

    const message = [
      "New Scrap Enquiry - Eastern Scrapbuyers",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Scrap Type: ${scrapType || "Not selected"}`,
      `Image / Document Link: ${imageLink || "Not provided"}`,
      `Details: ${details || "Not provided"}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setStatus("Your WhatsApp enquiry is ready. Please send the message.");

    form.reset();
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-white/15 bg-[#101820] px-4 py-3 text-sm font-normal text-white placeholder:text-slate-500 outline-none transition duration-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20";

  const labelClass =
    "block text-sm font-bold text-slate-200";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#1b2833] p-6 shadow-xl sm:p-8"
    >
      {/* Heading */}
      <h3 className="text-2xl font-black text-white">
        Get Scrap Valuation
      </h3>

      <p
        dir="rtl"
        lang="ar"
        className="mt-2 text-sm font-semibold text-amber-400"
      >
        احصل على تقييم للسكراب
      </p>

      <p className="mt-3 text-sm leading-6 text-slate-300">
        Fill in your scrap details and send your enquiry directly
        to Eastern Scrapbuyers through WhatsApp.
      </p>

      {/* Form Fields */}
      <div className="mt-7 grid gap-5 sm:grid-cols-2">

        {/* Name */}
        <label className={labelClass}>
          Full Name / Company Name *
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Enter your name"
            className={inputClass}
          />
        </label>

        {/* Phone */}
        <label className={labelClass}>
          Phone Number / WhatsApp *
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+966 57 847 0795"
            className={inputClass}
          />
        </label>

        {/* Email */}
        <label className={labelClass}>
          Email *
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="your@email.com"
            className={inputClass}
          />
        </label>

        {/* Scrap Type */}
        <label className={labelClass}>
          Scrap Type
          <select
            name="scrapType"
            defaultValue=""
            className={`${inputClass} bg-[#101820]`}
          >
            <option value="">Select scrap type</option>
            <option>Iron & Steel</option>
            <option>Copper</option>
            <option>Aluminum</option>
            <option>Brass</option>
            <option>Cables & Wires</option>
            <option>Battery & E-Scrap</option>
            <option>Industrial Machinery</option>
            <option>AC & Chiller</option>
            <option>Transformer</option>
            <option>Construction & Demolition</option>
            <option>Warehouse Scrap</option>
            <option>Mixed / Other Scrap</option>
          </select>
        </label>

        {/* Image Link */}
        <label className={`${labelClass} sm:col-span-2`}>
          Image / Document Public Link

          <input
            name="imageLink"
            type="url"
            placeholder="Paste your Google Drive public link"
            className={inputClass}
          />

          <span className="mt-2 block text-xs font-normal leading-5 text-slate-400">
            Upload your image or document to Google Drive, enable public
            link access, then paste the link here.
          </span>
        </label>

        {/* Details */}
        <label className={`${labelClass} sm:col-span-2`}>
          Message in Details

          <textarea
            name="details"
            rows={5}
            placeholder="Describe scrap type, estimated quantity in tons and pickup location..."
            className={`${inputClass} resize-y`}
          />
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-4 font-black text-[#101820] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-amber-500/20 active:translate-y-0"
      >
        Send Enquiry on WhatsApp
        <span aria-hidden="true">↗</span>
      </button>

      {/* Status Message */}
      {status && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm font-semibold text-green-400"
        >
          {status}
        </p>
      )}
    </form>
  );
}