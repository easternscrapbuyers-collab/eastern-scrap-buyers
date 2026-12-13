"use client";

import { useEffect, useState } from "react";
import { BUSINESS } from "./site-data";

const heroImages = [
  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=2000&q=90",
  "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=2000&q=90",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=2000&q=90",
];

export default function Hero() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[650px] items-center justify-center overflow-hidden bg-[#101820] text-center text-white sm:min-h-[720px]"
    >
      {/* Background Image Slider */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={image}
            aria-hidden="true"
            className={`hero-bg-image absolute inset-0 bg-cover bg-center ${
              activeImage === index ? "is-active" : ""
            }`}
            style={{ backgroundImage: `url("${image}")` }}
          />
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#080f16]/70 via-[#080f16]/65 to-[#080f16]/90" />

      {/* Hero Content */}
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">

          {/* Arabic Heading */}
          <p
            dir="rtl"
            lang="ar"
            className="hero-fade-up mb-5 text-lg font-bold text-amber-400 sm:text-xl"
          >
            أفضل مشتري سكراب في الدمام والمنطقة الشرقية
          </p>

          {/* Top Label */}
          <div className="hero-fade-up-delay-1 mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-amber-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Industrial & Commercial Scrap Buyer
          </div>

          {/* Main Heading */}
          <h1 className="hero-fade-up-delay-2 text-4xl font-black leading-[1.12] text-white sm:text-5xl lg:text-7xl">
            Best Scrap Buyer in{" "}
            <span className="text-amber-400">Dammam</span> & Eastern Province
          </h1>

          {/* English Description */}
          <p className="hero-fade-up-delay-3 mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-100 sm:text-lg">
            We buy all types of metal scrap including copper, aluminum, iron, steel, cables, batteries, and industrial machinery. Fast pickup and instant spot cash payment guaranteed.
          </p>

          {/* Arabic Description */}
          <p
            dir="rtl"
            lang="ar"
            className="hero-fade-up-delay-3 mx-auto mt-4 max-w-3xl text-sm leading-8 text-slate-200"
          >
            نشتري كميات كبيرة من الحديد والفولاذ والنحاس والألمنيوم
            والكابلات والبطاريات والمعدات الصناعية في الدمام والمنطقة الشرقية.
          </p>

          {/* Buttons */}
          <div className="hero-fade-up-delay-4 mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              className="inline-flex items-center justify-center rounded-lg bg-green-600 px-7 py-4 font-extrabold !text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-green-700 hover:!text-white hover:shadow-xl active:scale-95"
            >
              Get Instant Quote / WhatsApp ↗
            </a>
            <a
              href={`tel:${BUSINESS.phone2}`}
              className="inline-flex items-center justify-center rounded-lg border-2 border-white/70 px-7 py-4 font-extrabold !text-white transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-amber-400 hover:bg-white hover:!text-slate-950 active:scale-95"
            >
              ☎ Call Now: {BUSINESS.phone2}
            </a>
          </div>

          {/* Bottom Highlights */}
          <div className="hero-fade-up-delay-4 mx-auto mt-12 grid max-w-xl grid-cols-3 border-t border-white/20 pt-6 text-center">
            <div>
              <p className="text-2xl font-black text-amber-400 sm:text-3xl">
                BULK
              </p>
              <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                Quantity Scrap
              </p>
            </div>

            <div className="border-x border-white/20 px-4">
              <p className="text-2xl font-black text-amber-400 sm:text-3xl">
                FAST
              </p>
              <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                Pickup Arrangement
              </p>
            </div>

            <div className="px-2">
              <p className="text-2xl font-black text-amber-400 sm:text-3xl">
                FAIR
              </p>
              <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                Market Quotation
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}