
import Link from "next/link";
import { BUSINESS } from "./site-data";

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
  "Construction Scrap",
  "Demolition Scrap",
];

const features = [
  {
    number: "01",
    title: "Bulk Scrap Buying",
    text: "We focus on industrial and commercial scrap enquiries, from suitable bulk loads to large quantities.",
  },
  {
    number: "02",
    title: "Multiple Scrap Categories",
    text: "We purchase different metal and industrial materials, subject to evaluation and agreement.",
  },
  {
    number: "03",
    title: "Business-Focused Service",
    text: "We work with factories, warehouses, contractors and commercial facilities.",
  },
  {
    number: "04",
    title: "Collection Arrangements",
    text: "We discuss material details, estimated weight and site location to arrange collection.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#101820] text-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-white/10 px-5 py-16 sm:py-24">
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-amber-500/10 blur-[100px]" />
        <div className="mx-auto max-w-6xl text-center">
          <span className="badge badge-outline border-amber-500/30 bg-amber-500/10 px-4 py-3 text-[10px] font-black tracking-[0.2em] text-amber-400">
            ABOUT EASTERN SCRAPBUYERS
          </span>

          <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Your Bulk Scrap Buying Partner in{" "}
            <span className="text-amber-400">Dammam</span>
          </h1>

          <p
            dir="rtl"
            lang="ar"
            className="mt-4 text-base font-bold text-amber-400 sm:text-lg"
          >
            شريكك لشراء السكراب بالكميات الكبيرة في الدمام والمنطقة الشرقية
          </p>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            Eastern Scrapbuyers buys bulk metal scrap and selected industrial
            materials from businesses, factories, warehouses and contractors
            across Dammam and the Eastern Province, Saudi Arabia.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="btn border-amber-400 bg-amber-500 px-7 text-sm font-black text-[#101820] hover:border-amber-300 hover:bg-amber-400"
            >
              Contact Our Team ↗
            </Link>
            <Link
              href="/"
              className="btn border-white/15 bg-white/5 px-7 text-sm font-bold text-white hover:border-amber-400/40 hover:bg-white/10"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Company introduction */}
      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-400">
              WHO WE ARE
            </p>
            <h2 className="mt-3 text-2xl font-black leading-tight sm:text-4xl">
              Industrial & Commercial Scrap Buyer
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              We help businesses sell unwanted metal and industrial materials
              through a straightforward scrap buying process. Our focus is on
              bulk quantities and commercial enquiries.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
              From iron and steel to copper, aluminum, cables, batteries,
              machinery and selected equipment, contact us with your material
              type, estimated quantity and site location to discuss a quotation.
            </p>
            <p className="mt-4 text-sm font-bold text-amber-400">
              Minimum enquiry quantity: 1 ton
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              ["BULK", "Quantity-focused buying"],
              ["METALS", "Multiple scrap categories"],
              ["BUSINESS", "Commercial enquiries"],
              ["EASTERN", "Eastern Province coverage"],
            ].map(([label, description]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#263541] via-[#1b2833] to-[#111d26] p-5 sm:p-6"
              >
                <p className="text-lg font-black tracking-wide text-amber-400">
                  {label}
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-white/[0.07] bg-[#0d151c] px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              WHY EASTERN SCRAPBUYERS
            </p>
            <h2 className="mt-3 text-2xl font-black sm:text-4xl">
              A Straightforward Scrap Buying Process
            </h2>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#263541] via-[#1b2833] to-[#111d26] p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-400/40"
              >
                <span className="text-xs font-black tracking-widest text-amber-400">
                  {feature.number}
                </span>
                <h3 className="mt-4 text-base font-black">{feature.title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
                  {feature.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-black tracking-[0.2em] text-amber-400">
            WHAT WE BUY
          </p>
          <h2 className="mt-3 text-2xl font-black sm:text-4xl">
            Scrap Materials We Purchase
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Contact us with details of your bulk metal or industrial scrap
            materials for evaluation.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {materials.map((material) => (
              <span
                key={material}
                className="badge h-auto border border-white/10 bg-gradient-to-r from-[#263541] to-[#17232d] px-4 py-3 text-xs font-bold text-slate-200"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="px-5 pb-14 sm:pb-20">
        <div className="mx-auto max-w-6xl rounded-2xl border border-amber-400/20 bg-gradient-to-r from-[#263541] via-[#1b2833] to-[#111d26] p-6 text-center sm:p-10">
          <p className="text-xs font-black tracking-[0.2em] text-amber-400">
            SERVICE COVERAGE
          </p>
          <h2 className="mt-3 text-2xl font-black sm:text-3xl">
            Dammam & Eastern Province
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            Serving Dammam, Al Khobar, Dhahran, Jubail, Qatif, Al Ahsa and
            other locations across the Eastern Province. Contact us to confirm
            collection availability at your site.
          </p>
          <Link
            href="/contact"
            className="btn mt-6 border-amber-400 bg-amber-500 px-7 font-black text-[#101820] hover:bg-amber-400"
          >
            Request a Scrap Quotation ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
