import { BUSINESS } from "./site-data";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#101820] px-5 py-20 text-white sm:py-24">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1800&q=85')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#101820]/85" />

      {/* Decorative Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="mx-auto max-w-5xl text-center">

        {/* Label */}
        <p className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
          Ready to Sell Your Scrap?
        </p>

        {/* Heading */}
        <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
          Ready for Scrap Pickup & Collection?
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
          Contact Eastern Scrapbuyers with your scrap type, estimated
          quantity and location. Our team can discuss your collection
          requirements and quotation.
        </p>

        {/* Arabic */}
        <p
          dir="rtl"
          lang="ar"
          className="mt-5 text-lg font-semibold leading-8 text-amber-300"
        >
          ابدأ معنا الآن للحصول على خدمات شراء السكراب وإعادة التدوير
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-8 py-4 font-black text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-green-600/20 active:translate-y-0"
          >
            WHATSAPP US
            <span aria-hidden="true">↗</span>
          </a>

          {/* Call */}
          <a
            href={`tel:${BUSINESS.phone2}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-amber-400/60 bg-transparent px-8 py-4 font-black text-amber-400 transition duration-300 hover:-translate-y-1 hover:bg-amber-500 hover:text-[#101820] active:translate-y-0"
          >
            CALL NOW
            <span aria-hidden="true">☎</span>
          </a>

        </div>

        {/* Bottom Text */}
        <p className="mt-8 text-xs font-medium tracking-wide text-slate-400">
          Bulk Metal Scrap • Industrial Scrap • Commercial Waste
        </p>
      </div>
    </section>
  );
}