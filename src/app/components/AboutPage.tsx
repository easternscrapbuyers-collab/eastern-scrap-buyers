
import Link from "next/link";
import { BUSINESS, areas } from "./site-data";

const materials = [
  "Iron & Steel Scrap",
  "Copper Scrap",
  "Aluminum Scrap",
  "Brass Scrap",
  "Metal Cables",
  "Battery Scrap",
  "Transformers",
  "AC & Chillers",
  "Industrial Machinery",
  "Electrical Panels",
  "Warehouse Scrap",
  "Construction Scrap",
  "Demolition Scrap",
  "Iron Pipes",
];

const services = [
  {
    icon: "🏗️",
    title: "Iron & Steel Scrap",
    ar: "سكراب الحديد والفولاذ",
    text: "We purchase bulk iron and steel scrap, including structural beams, steel plates, pipes, metal sections and construction materials.",
  },
  {
    icon: "🔌",
    title: "Copper & Cable Scrap",
    ar: "سكراب النحاس والكابلات",
    text: "We buy copper wires, insulated cables, copper pipes, cable coils and selected industrial cable materials.",
  },
  {
    icon: "⚙️",
    title: "Aluminum & Brass Scrap",
    ar: "سكراب الألمنيوم والنحاس الأصفر",
    text: "We purchase aluminum sheets, profiles, extrusions, window frames, brass components and recyclable metal materials.",
  },
  {
    icon: "🔋",
    title: "Battery & E-Scrap",
    ar: "سكراب البطاريات والنفايات الإلكترونية",
    text: "We accept enquiries for used automotive and industrial batteries, electrical panels, circuit boards and selected electronic scrap.",
  },
  {
    icon: "🏭",
    title: "Industrial & Demolition Scrap",
    ar: "سكراب المصانع والهدم الصناعي",
    text: "We handle bulk enquiries for unwanted machinery, factory equipment, warehouse scrap and dismantled steel structures.",
  },
];

const benefits = [
  {
    icon: "🚛",
    title: "Fast & Free Pickup",
    text: "Enjoy fast and free scrap collection arrangements directly from your site across our service areas.",
  },
  {
    icon: "💵",
    title: "Instant Spot Cash",
    text: "Receive instant cash payment upon completion of weighing and loading, according to the agreed transaction.",
  },
  {
    icon: "📈",
    title: "Best Market Rates",
    text: "Get competitive market-based prices for your iron, copper, aluminum, cables and industrial scrap.",
  },
  {
    icon: "🛡️",
    title: "Licensed & Trusted",
    text: "Work with a professional scrap buying team committed to reliable service and responsible business practices.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Details",
    ar: "أرسل التفاصيل",
    text: "Send scrap photos, material type, estimated tonnage and site location.",
  },
  {
    number: "02",
    title: "Discuss Quotation",
    ar: "مناقشة عرض السعر",
    text: "We review your enquiry and discuss pricing and evaluation requirements.",
  },
  {
    number: "03",
    title: "Arrange Collection",
    ar: "ترتيب الاستلام",
    text: "Collection, loading and transportation arrangements are agreed.",
  },
  {
    number: "04",
    title: "Complete Transaction",
    ar: "إتمام المعاملة",
    text: "Finalize weighing and payment according to the agreed terms.",
  },
];

const card =
  "group rounded-2xl border border-white/10 bg-gradient-to-br from-[#263541] via-[#1b2833] to-[#111d26] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 sm:p-6";

const animatedCard =
  "group relative isolate overflow-hidden rounded-2xl p-[1px]";

const animatedInner =
  "relative z-10 h-full rounded-[15px] bg-gradient-to-br from-[#263541] via-[#1b2833] to-[#111d26] p-5 sm:p-6";

export default function AboutPage() {
  const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}`;
  const phoneUrl = `tel:${BUSINESS.phone}`;

  return (
    <main className="overflow-hidden bg-[#101820] text-white">

      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-white/10 px-5 py-14 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-80 w-80 rounded-full bg-amber-500/10 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-72 w-72 rounded-full bg-amber-500/[0.06] blur-[100px]" />

        <div className="mx-auto max-w-5xl text-center">
          <span className="badge badge-outline border-amber-500/30 bg-amber-500/10 px-4 py-3 text-[10px] font-black tracking-[0.2em] text-amber-400">
            ABOUT EASTERN SCRAPBUYERS
          </span>

          <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Trusted Bulk Scrap Buyer in{" "}
            <span className="bg-gradient-to-r from-amber-300 to-yellow-500 bg-clip-text text-transparent">
              Dammam
            </span>
          </h1>

          <p
            dir="rtl"
            lang="ar"
            className="mt-4 text-sm font-bold text-amber-400 sm:text-lg"
          >
            مشتري موثوق للسكراب بالكميات الكبيرة في الدمام والمنطقة الشرقية
          </p>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            Eastern Scrapbuyers purchases bulk metal scrap and selected
            industrial materials from factories, warehouses, contractors
            and commercial facilities across Dammam and the Eastern Province
            of Saudi Arabia.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="btn border-amber-400 bg-amber-500 px-7 font-black text-[#101820] hover:border-amber-300 hover:bg-amber-400"
            >
              Get Bulk Scrap Quote ↗
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Eastern Scrapbuyers on WhatsApp"
              className="animated-border whatsapp-border w-full sm:w-auto"
            >
              <span>WhatsApp Us ↗</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {["BULK QUANTITIES", "INDUSTRIAL SCRAP", "EASTERN PROVINCE"].map(
              (item) => (
                <span
                  key={item}
                  className="badge badge-outline border-white/10 bg-white/[0.04] px-4 py-3 text-[9px] font-bold tracking-widest text-slate-300"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="px-5 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              WHO WE ARE
            </p>

            <h2 className="mt-3 text-2xl font-black leading-tight sm:text-4xl">
              Industrial & Commercial Scrap Buying Solutions
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Eastern Scrapbuyers is a Dammam-based bulk scrap buying
              business serving industrial and commercial customers across
              Saudi Arabia&apos;s Eastern Province. We focus on purchasing
              unwanted metal, machinery and selected industrial materials
              in bulk quantities.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
              Whether you have iron beams, copper cables, aluminum,
              batteries, transformers, old machinery or warehouse scrap,
              share your material details, estimated weight and site
              location to discuss a suitable quotation.
            </p>

            <span className="badge mt-4 border border-amber-400/20 bg-amber-400/[0.08] px-4 py-3 font-bold text-amber-400">
              Minimum enquiry quantity: 1 Ton
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              ["BULK", "Industrial & commercial quantities"],
              ["METALS", "Multiple recyclable materials"],
              ["DAMMAM", "Based in Saudi Arabia"],
              ["SERVICE", "Eastern Province coverage"],
            ].map(([title, text]) => (
              <div key={title} className={card}>
                <h3 className="text-lg font-black tracking-wide text-amber-400">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZED SERVICES */}
      <section className="border-y border-white/[0.07] bg-[#0d151c] px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              WHAT WE BUY
            </p>

            <h2 className="mt-3 text-2xl font-black sm:text-4xl">
              Our Specialized Scrap Buying Services
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
              We handle a wide range of industrial and commercial scrap
              materials, subject to evaluation and agreement.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className={`${animatedCard} service-card`}
              >
                <div className={`${animatedInner} service-card-inner`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/[0.08] text-2xl transition duration-300 group-hover:scale-110 group-hover:bg-amber-400/15">
                    {service.icon}
                  </div>

                  <h3 className="mt-4 font-black sm:text-lg">
                    {service.title}
                  </h3>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-2 text-sm font-semibold text-amber-400"
                  >
                    {service.ar}
                  </p>

                  <p className="mt-3 text-xs leading-6 text-slate-400 sm:text-sm">
                    {service.text}
                  </p>

                  <div className="mt-5 h-[2px] w-9 rounded-full bg-amber-500/70 transition-all duration-300 group-hover:w-16" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              WHY EASTERN SCRAPBUYERS
            </p>

            <h2 className="mt-3 text-2xl font-black sm:text-4xl">
              Why Choose Our Scrap Buying Services?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Reliable collection, competitive pricing and straightforward
              transactions for bulk industrial and commercial scrap.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className={`${animatedCard} benefit-card`}
              >
                <div className={`${animatedInner} benefit-card-inner`}>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/[0.08] text-2xl transition duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-amber-400/15">
                    {benefit.icon}
                  </span>

                  <h3 className="mt-4 font-black sm:text-lg">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
                    {benefit.text}
                  </p>

                  <div className="mt-5 h-[2px] w-9 rounded-full bg-amber-500/70 transition-all duration-300 group-hover:w-16" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="border-y border-white/[0.07] bg-[#0d151c] px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              HOW WE WORK
            </p>

            <h2 className="mt-3 text-2xl font-black sm:text-4xl">
              From Scrap Enquiry to Collection
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article
                key={step.number}
                className={`${animatedCard} process-card`}
              >
                <div className={`${animatedInner} process-card-inner`}>
                  <span className="text-xs font-black tracking-widest text-amber-400">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-3 font-black">{step.title}</h3>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-2 text-sm font-semibold text-amber-400"
                  >
                    {step.ar}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
                    {step.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MATERIALS */}
      <section className="px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-black tracking-[0.2em] text-amber-400">
            SCRAP CATEGORIES
          </p>

          <h2 className="mt-3 text-2xl font-black sm:text-4xl">
            Materials We Purchase
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Contact us with details of your bulk metal, equipment or
            industrial scrap for evaluation.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {materials.map((material) => (
              <span
                key={material}
                className="badge h-auto border border-white/10 bg-gradient-to-r from-[#263541] to-[#17232d] px-4 py-3 text-xs font-bold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:text-amber-300"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE COVERAGE */}
      <section className="px-5 pb-12 sm:pb-16">
        <div className="group relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-amber-400/20 bg-gradient-to-br from-[#263541] via-[#1b2833] to-[#111d26] p-6 text-center transition duration-300 hover:border-amber-400/50 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-amber-500/[0.07] blur-3xl transition duration-500 group-hover:bg-amber-500/15" />

          <div className="relative">
            <p className="text-xs font-black tracking-[0.2em] text-amber-400">
              WHERE WE OPERATE
            </p>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              Scrap Buyer in Dammam & Eastern Province
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              We serve industrial and commercial scrap enquiries across
              Dammam and surrounding areas. Contact us to confirm collection
              availability for your location.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {areas.map((area) => (
                <span
                  key={area.en}
                  className="badge h-auto gap-1 border border-white/10 bg-white/[0.05] px-3 py-3 text-xs font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-amber-400/10"
                >
                  {area.en}
                  <span className="text-amber-400">·</span>
                  <span dir="rtl" lang="ar">{area.ar}</span>
                </span>
              ))}
            </div>

            <Link
              href="/contact"
              className="btn mt-7 border-amber-400 bg-amber-500 px-7 font-black text-[#101820] transition hover:scale-105 hover:border-amber-300 hover:bg-amber-400"
            >
              Request a Scrap Quotation ↗
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-white/10 bg-[#0d151c] px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-black tracking-[0.2em] text-amber-400">
            EASTERN SCRAPBUYERS
          </p>

          <h2 className="mt-3 text-2xl font-black sm:text-4xl">
            Have Bulk Metal or Industrial Scrap to Sell?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Share your scrap photos, estimated quantity and site location.
            Contact our team to discuss your bulk scrap enquiry.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get a bulk scrap quotation on WhatsApp"
              className="animated-border whatsapp-border w-full sm:w-auto"
            >
              <span>WhatsApp for Bulk Quote ↗</span>
            </a>

            <a
              href={phoneUrl}
              aria-label="Call Eastern Scrapbuyers"
              className="animated-border call-border w-full sm:w-auto"
            >
              <span>☎ Call Now</span>
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
