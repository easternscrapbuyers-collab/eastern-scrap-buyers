
"use client";

import { useEffect, useState } from "react";

const heroImages = [
  "/bg-1.jpg",
  "/bg-2.jpg",
  "/bg-3.jpg",
];

const PHONE = "+966579036179";
const WHATSAPP = "966579036179";

const materials = [
  "IRON & STEEL",
  "COPPER",
  "ALUMINUM",
  "CABLES",
  "BATTERIES",
  "INDUSTRIAL SCRAP",
];

export default function Hero() {
  const [activeImage, setActiveImage] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(PHONE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-64px)] items-center justify-center overflow-hidden bg-[#0b1420] px-4 py-6 text-center text-white lg:min-h-[calc(100svh-110px)]"
    >
      {/* BACKGROUND SLIDER */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={image}
            aria-hidden="true"
            className={`hero-bg-image ${
              activeImage === index ? "is-active" : ""
            }`}
            style={{ backgroundImage: `url("${image}")` }}
          />
        ))}
      </div>

      {/* OVERLAYS */}
      <div className="absolute inset-0 z-10 bg-[#07111b]/45" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#07111b]/55 via-[#07111b]/45 to-[#07111b]/55" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#07111b]/80 via-transparent to-[#07111b]/20" />

      {/* GOLD GLOW */}
      <div className="absolute left-1/2 top-1/2 z-10 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[110px] sm:h-[350px] sm:w-[350px]" />

      {/* BOTTOM BORDER */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

      {/* HERO CONTENT */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center">

        {/* LABEL */}
        <div className="hero-fade-up mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-black/30 px-3 py-1.5 backdrop-blur-xl sm:mb-4 sm:px-4 sm:py-2">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>

          <span className="text-[9px] font-black uppercase tracking-wider text-amber-200 sm:text-xs">
            Industrial & Commercial Scrap Buyer
          </span>
        </div>

        {/* SEO MAIN HEADING */}
        <h1 className="hero-fade-up-delay-1 w-full text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
          Best Scrap Buyer in
          <br />
          <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 bg-clip-text text-transparent">
            Dammam & Eastern Province
          </span>
        </h1>

        {/* SEO DESCRIPTION */}
        <p className="hero-fade-up-delay-2 mt-3 max-w-2xl px-2 text-xs leading-6 text-slate-200 sm:mt-4 sm:text-base sm:leading-7">
          Looking for a reliable scrap buyer in Dammam?
          We buy bulk iron, steel, copper, aluminum, cables,
          batteries and industrial scrap at competitive prices.
        </p>

        {/* ARABIC DESCRIPTION */}
        <p
          dir="rtl"
          lang="ar"
          className="hero-fade-up-delay-2 mt-2 px-2 text-sm font-bold leading-6 text-amber-200 sm:text-base"
        >
          أفضل مشتري سكراب في الدمام والمنطقة الشرقية
        </p>

        {/* MATERIALS */}
        <div className="hero-fade-up-delay-2 mt-4 flex w-full flex-wrap justify-center gap-2 px-1">
          {materials.map((item) => (
            <span
              key={item}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-[9px] font-bold tracking-wider text-amber-200 backdrop-blur-md sm:px-3 sm:py-2 sm:text-[11px]"
            >
              {item}
            </span>
          ))}
        </div>

        {/* SERVICE AREAS */}
        <p className="hero-fade-up-delay-2 mt-3 max-w-xl px-2 text-[10px] leading-5 text-slate-300 sm:text-sm">
          Dammam · Jubail · Khobar · Dhahran · Qatif · Al Ahsa
        </p>

        {/* CONTACT BUTTONS */}
        <div className="hero-fade-up-delay-3 mt-5 flex w-full max-w-lg flex-col justify-center gap-6 px-2 sm:mt-6 sm:flex-row sm:gap-12">

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Eastern Scrapbuyers on WhatsApp"
            className="animated-border whatsapp-border w-full sm:w-auto"
          >
            <span>WhatsApp for Quote ↗</span>
          </a>

          <a
            href={`tel:${PHONE}`}
            aria-label="Call Eastern Scrapbuyers"
            className="animated-border call-border w-full sm:w-auto"
          >
            <span>☎ Call Now</span>
          </a>
        </div>

        {/* PHONE NUMBER COPY */}
        <div className="hero-fade-up-delay-3 mt-4 flex items-center justify-center gap-3 rounded-full border border-white/10 bg-black/35 px-4 py-2.5 backdrop-blur-xl">
          <span className="text-xs font-semibold tracking-wide text-slate-200 sm:text-sm">
            {PHONE}
          </span>

          <span className="h-4 w-px bg-white/20" />

          <button
            type="button"
            onClick={copyNumber}
            aria-label="Copy phone number"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 transition hover:text-amber-200"
          >
            {copied ? (
              <>
                <span>✓</span>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <span>▢</span>
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* TRUST POINTS */}
        <div className="hero-fade-up-delay-4 mt-5 grid w-full max-w-lg grid-cols-3 border-t border-white/15 pt-3 sm:mt-6 sm:pt-4">
          <div>
            <p className="text-base font-black text-amber-400 sm:text-xl">
              BULK
            </p>
            <p className="text-[9px] text-slate-400 sm:text-xs">
              Large Quantity
            </p>
          </div>

          <div className="border-x border-white/15">
            <p className="text-base font-black text-amber-400 sm:text-xl">
              FAST
            </p>
            <p className="text-[9px] text-slate-400 sm:text-xs">
              Pickup Service
            </p>
          </div>

          <div>
            <p className="text-base font-black text-amber-400 sm:text-xl">
              FAIR
            </p>
            <p className="text-[9px] text-slate-400 sm:text-xs">
              Market Prices
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
