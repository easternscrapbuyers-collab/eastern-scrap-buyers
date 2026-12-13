import { BUSINESS } from "./site-data";

const features = [
  "Clear discussion before the transaction",
  "Material and quantity-based evaluation",
  "Collection arrangements for suitable loads",
  "Industrial and commercial scrap enquiries",
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-28 bg-[#101820] px-5 py-20 text-white sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Image Section */}
        <div className="group relative min-h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-[#1b2833] shadow-2xl sm:min-h-[450px]">
          <img
            src="https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1200&q=85"
            alt="Industrial metal recycling and scrap materials"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#080f16]/95 via-[#080f16]/20 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
              Eastern Scrapbuyers
            </p>

            <h3 className="mt-3 max-w-lg text-2xl font-black leading-tight text-white sm:text-3xl">
              Industrial & Commercial Scrap Buying
            </h3>

            <div className="mt-5 h-1 w-16 rounded-full bg-amber-500" />
          </div>
        </div>

        {/* About Content */}
        <div>
          <p className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            About Our Business
          </p>

          <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl">
            Your Reliable Scrap Buying Partner in Dammam
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-300 sm:text-base">
            Eastern Scrapbuyers focuses on industrial and commercial scrap
            buying enquiries in Dammam and the Eastern Province of Saudi
            Arabia. We deal with different categories of metal scrap,
            electrical materials, machinery and selected industrial assets.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-300 sm:text-base">
            Our approach is based on communication, material evaluation,
            quantity and agreed collection arrangements. Businesses,
            contractors, warehouses and individuals can contact us to discuss
            their scrap requirements.
          </p>

          {/* Features */}
          <ul className="mt-8 space-y-4">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/10 font-black text-amber-400">
                  ✓
                </span>

                <span className="text-sm font-semibold leading-6 text-slate-200">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-7 py-4 font-black text-[#101820] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-amber-400 active:translate-y-0"
          >
            Contact Our Team
            <span aria-hidden="true">↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}