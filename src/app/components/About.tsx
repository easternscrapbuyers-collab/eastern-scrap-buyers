
import { BUSINESS } from "./site-data";

const features = [
  {
    number: "01",
    title: "Bulk Scrap Buying",
    description: "Industrial and commercial scrap in bulk quantities.",
  },
  {
    number: "02",
    title: "Multiple Scrap Categories",
    description: "Iron, steel, copper, aluminum, cables and more.",
  },
  {
    number: "03",
    title: "Business-Focused",
    description: "Serving factories, warehouses and contractors.",
  },
  {
    number: "04",
    title: "Collection Arrangements",
    description: "Discuss quantity, location and collection requirements.",
  },
];

const materials = [
  "Iron & Steel",
  "Copper",
  "Aluminum",
  "Brass",
  "Metal Cables",
  "Batteries",
  "Transformers",
  "AC & Chillers",
  "Industrial Machinery",
  "Warehouse Scrap",
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-28 overflow-hidden bg-[#101820] px-5 py-10 text-white sm:py-14"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="badge badge-outline border-amber-500/30 bg-amber-500/[0.08] px-3 py-2.5 text-[10px] font-black tracking-[0.2em] text-amber-400">
            ABOUT EASTERN SCRAPBUYERS
          </span>

          <h2
            id="about-heading"
            className="mt-3 text-2xl font-black leading-tight sm:text-4xl"
          >
            Your Reliable Bulk Scrap Buyer in{" "}
            <span className="text-amber-400">Dammam</span>
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-2 text-sm font-bold text-amber-400 sm:text-base"
          >
            شريكك الموثوق لشراء الخردة بالكميات الكبيرة في الدمام
          </p>

          <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
            Eastern Scrapbuyers buys bulk metal scrap and industrial
            materials from factories, warehouses, contractors and
            commercial facilities across Dammam and the Eastern Province.
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            We purchase iron, steel, copper, aluminum, brass, cables,
            batteries, transformers, AC units, machinery and selected
            industrial scrap. Contact us to discuss pricing and collection.
          </p>

          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Eastern Scrapbuyers on WhatsApp"
            className="animated-border whatsapp-border mx-auto mt-5 inline-flex w-full max-w-[230px] items-center justify-center"
          >
            <span>Contact Our Team ↗</span>
          </a>
        </div>

        {/* Feature Cards */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="group rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#1d2b36] to-[#16232d] p-4 transition duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/[0.05]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black tracking-widest text-amber-400">
                  {feature.number}
                </span>
                <span className="h-px w-9 bg-amber-500/40 transition-all duration-300 group-hover:w-14" />
              </div>

              <h3 className="mt-3 text-sm font-black text-white">
                {feature.title}
              </h3>

              <p className="mt-1.5 text-xs leading-5 text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Materials */}
        <div className="mt-9 border-t border-white/[0.08] pt-7">
          <div className="text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-amber-400">
              WHAT WE BUY
            </p>

            <h3 className="mt-2 text-xl font-black sm:text-2xl">
              Industrial & Commercial Scrap
            </h3>

            <p className="mt-2 text-xs text-slate-400 sm:text-sm">
              Bulk buying of various metal and industrial materials.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {materials.map((material) => (
              <span
                key={material}
                className="rounded-lg border border-white/10 bg-[#1b2833] px-3 py-2 text-[11px] font-bold text-slate-300 transition duration-200 hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-400 sm:text-xs"
              >
                {material}
              </span>
            ))}
          </div>
        </div>

        {/* Service Area CTA */}
        <div className="relative mt-8 overflow-hidden rounded-xl border border-amber-500/20 bg-gradient-to-r from-[#202e38] via-[#1b2833] to-[#17232d] px-5 py-5 text-center sm:px-8 sm:py-6">
          <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-amber-500/[0.08] blur-3xl" />

          <div className="relative">
            <p className="text-[10px] font-black tracking-[0.2em] text-amber-400">
              OUR SERVICE COVERAGE
            </p>

            <h3 className="mt-2 text-lg font-black sm:text-2xl">
              Serving Dammam & Eastern Province
            </h3>

            <p className="mx-auto mt-2 max-w-2xl text-xs leading-6 text-slate-400 sm:text-sm">
              Dammam, Al Khobar, Dhahran, Jubail, Qatif, Al Ahsa
              and other locations across the Eastern Province.
            </p>

            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
                "Hello, I have bulk industrial scrap to sell. I would like to discuss a quotation and collection."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-lg border border-amber-400/30 bg-amber-500 px-5 py-2.5 text-xs font-black text-[#101820] shadow-lg shadow-amber-500/10 transition hover:bg-amber-400"
            >
              Get a Bulk Scrap Quote ↗
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
