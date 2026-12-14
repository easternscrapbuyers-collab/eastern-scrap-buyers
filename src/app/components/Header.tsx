import Link from "next/link";
import { BUSINESS, navigation } from "./site-data";


export default function Header() {
  return (
    <>
      <div className="bg-[#101820] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2 text-xs sm:text-sm">
          <p className="text-slate-300">
            Industrial & Commercial Scrap Buyer · Dammam, Saudi Arabia
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={`tel:${BUSINESS.phone1}`}
              className="transition hover:text-amber-400"
            >
              +966 57 847 0795
            </a>

            <a
              href={`tel:${BUSINESS.phone2}`}
              className="transition hover:text-amber-400"
            >
              +966 54 181 8766
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4"
        >
          <Link
            href="/"
            aria-label="Eastern Scrapbuyers home"
            className="shrink-0 text-lg font-black tracking-tight sm:text-xl"
          >
            <span className="text-amber-600">EASTERN</span>
            <span className="text-slate-900"> SCRAPBUYERS</span>
          </Link>

          <div className="hidden items-center gap-4 text-sm font-semibold xl:flex">
            {navigation.map(({ label, href }) => (
              <a
                key={`${label}-${href}`}
                href={href}
                className="whitespace-nowrap transition hover:text-amber-600"
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href={`tel:${BUSINESS.phone2}`}
            className="shrink-0 rounded-lg bg-amber-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-amber-700"
          >
            Call Now
          </a>
        </nav>

        <nav
          aria-label="Mobile navigation"
          className="flex gap-5 overflow-x-auto px-5 pb-3 text-xs font-semibold xl:hidden"
        >
          {navigation.map(({ label, href }) => (
            <a
              key={`mobile-${label}-${href}`}
              href={href}
              className="shrink-0 whitespace-nowrap transition hover:text-amber-600"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}