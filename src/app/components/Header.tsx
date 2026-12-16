
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "./site-data";

const PHONE = "+966579036179";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* DESKTOP TOP BAR */}
      <div className="hidden border-b border-white/5 bg-[#080f16] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5 text-[11px]">
          <p className="tracking-wider text-slate-400">
            INDUSTRIAL SCRAP BUYING & RECYCLING
            <span className="mx-2 text-amber-400">●</span>
            DAMMAM, SAUDI ARABIA
          </p>

          <span className="font-bold tracking-wide text-amber-300">
            EASTERN SCRAPBUYERS
          </span>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header
        className={`sticky top-0 z-50 border-b border-white/10 transition-all duration-300 ${
          scrolled
            ? "bg-[#0b1420]/95 shadow-xl backdrop-blur-2xl"
            : "bg-[#101b27]/90 backdrop-blur-xl"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">

          {/* LOGO */}
          <Link
            href="/"
            aria-label="Eastern Scrapbuyers homepage"
            className="flex shrink-0 items-center"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/logo-light-bg.png"
              alt="Eastern Scrapbuyers"
              width={80}
              height={30}
              priority
              className="h-9 w-auto rounded object-contain sm:h-10"
            />
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden items-center gap-5 xl:flex">
            {navigation.map(({ label, href }) => (
              <Link
                key={`${label}-${href}`}
                href={href}
                className="group relative whitespace-nowrap py-2 text-[12px] font-bold text-slate-300 transition hover:text-amber-300"
              >
                {label}
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-amber-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* DESKTOP CALL - HIDDEN ON MOBILE */}
          <a
            href={`tel:${PHONE}`}
            className="hidden shrink-0 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10 xl:inline-flex"
          >
            ☎ Call Now
          </a>

          {/* MOBILE ACTIONS - ONLY ONE CALL BUTTON */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <a
              href={`tel:${PHONE}`}
              className="animated-border call-border !px-3 !py-3 text-xs"
            >
              <span>☎ Call Now</span>
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xl text-white transition hover:bg-white/10"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <div
          className={`overflow-hidden bg-[#0b1420] transition-all duration-300 xl:hidden ${
            menuOpen
              ? "max-h-[85vh] border-t border-white/10 opacity-100"
              : "max-h-0 border-t-0 opacity-0"
          }`}
        >
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3">
            {navigation.map(({ label, href }) => (
              <Link
                key={`mobile-${label}-${href}`}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/5 py-4 text-sm font-semibold text-slate-300 transition hover:pl-2 hover:text-amber-400"
              >
                {label}
                <span className="float-right text-amber-400">↗</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
