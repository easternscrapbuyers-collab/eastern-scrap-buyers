import { BUSINESS } from "./site-data";

export default function BulkBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-amber-500 px-5 py-14 text-[#101820]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-white/15 blur-3xl" />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

        {/* Content */}
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.2em]">
            Industrial & Commercial Scrap
          </p>

          <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
            We Buy Bulk Quantity Metal Scrap
          </h2>

          <p className="mt-4 leading-7 text-[#263541]">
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
          href={`https://wa.me/${BUSINESS.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-4 font-black text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-green-600/20 active:translate-y-0"
        >
          Get Bulk Scrap Quote
          <span aria-hidden="true">↗</span>
        </a>

      </div>
    </section>
  );
}
