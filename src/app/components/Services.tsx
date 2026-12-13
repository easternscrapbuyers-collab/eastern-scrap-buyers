import { services, BUSINESS } from "./site-data";

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-28 bg-[#101820] px-5 py-20 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-[0.2em] text-amber-500">
            What We Buy
          </p>

          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            Our Scrap Buying Services
          </h2>

          <p className="mt-5 leading-8 text-slate-300">
            We purchase all types of scrap metals and industrial assets
            at competitive market rates across Dammam and the Eastern Province.
            Contact us for bulk scrap buying and collection enquiries.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1b2833] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-500 hover:shadow-xl"
            >
              {/* Service Image */}
              <div className="relative h-56 overflow-hidden bg-[#263541]">
                <img
                  src={service.image}
                  alt={`${service.title} Scrap Buyer in Dammam`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/30 bg-[#101820]/90 text-2xl text-white">
                  {service.icon}
                </span>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h3 className="text-xl font-black text-white transition group-hover:text-amber-400">
                  {service.title}
                </h3>

                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-2 text-sm font-semibold text-amber-400"
                >
                  {service.ar}
                </p>

                <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-300">
                  {service.description}
                </p>

                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-bold text-amber-400 transition duration-300 hover:gap-3 hover:text-amber-300"
                >
                  Learn More
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}