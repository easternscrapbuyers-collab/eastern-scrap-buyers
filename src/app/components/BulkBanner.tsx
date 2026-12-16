
import { BUSINESS } from "./site-data";

export default function BulkBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-amber-500 px-5 py-12 text-[#101820] sm:py-14">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-64 w-64 rounded-full bg-amber-300/40 blur-3xl" />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
        {/* Content */}
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#263541] sm:text-sm">
            Industrial & Commercial Scrap
          </p>

          <h2 className="mt-3 text-2xl font-black leading-tight sm:text-4xl">
            We Buy Bulk Quantity Metal Scrap
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#263541] sm:text-base">
            From commercial loads to large industrial scrap enquiries.
            Contact us with your estimated tonnage, material type and
            location for a quotation.
          </p>

          <p
            dir="rtl"
            lang="ar"
            className="mt-3 text-sm font-bold leading-7 text-[#263541]"
          >
            نشتري كميات كبيرة من السكراب والمعادن للمصانع والشركات والمشاريع.
          </p>
        </div>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
            "Hello, I am interested in selling bulk metal scrap. Please contact me for a quotation."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get a bulk scrap quotation on WhatsApp"
          className="animated-border whatsapp-border w-full max-w-xs shrink-0 md:w-auto"
        >
          <span>Get Bulk Scrap Quote ↗</span>
        </a>
      </div>
    </section>
  );
}
