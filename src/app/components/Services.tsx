
import { services, BUSINESS } from "./site-data";

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-28 bg-[#101820] px-5 py-14 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="badge badge-outline border-amber-500/30 bg-amber-500/10 px-4 py-3 font-bold tracking-wider text-amber-400">
            WHAT WE BUY
          </span>

          <h2
            id="services-heading"
            className="mt-4 text-2xl font-black leading-tight sm:text-4xl"
          >
            Our Scrap Buying Services
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-3 text-base font-bold text-amber-400"
          >
            خدمات شراء الخردة والمعادن
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            We purchase a wide range of metal scrap and industrial materials
            across Dammam and the Eastern Province. Contact us for bulk
            scrap buying and collection enquiries.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="service-card group"
            >
              <div className="service-card-inner">
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-[#263541] sm:h-56">
                  <img
                    src={service.image}
                    alt={`${service.title} scrap buying in Dammam`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-[#101820]/15 to-transparent" />

                  {/* Image Label */}
                  <span className="absolute bottom-4 left-4 rounded-full border border-amber-400/30 bg-[#101820]/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-400 backdrop-blur-md">
                    Industrial Scrap
                  </span>

                  {/* Hover Arrow */}
                  <span className="absolute bottom-4 right-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-amber-400/30 bg-amber-500 text-lg font-bold text-[#101820] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    ↗
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-black leading-snug text-white transition-colors duration-300 group-hover:text-amber-400 sm:text-xl">
                    {service.title}
                  </h3>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-2 text-sm font-semibold text-amber-400"
                  >
                    {service.ar}
                  </p>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-400">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <a
                      href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
                        `Hello, I am interested in selling ${service.title}. Please contact me for a bulk scrap quotation.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Get a quotation for ${service.title}`}
                      className="inline-flex items-center gap-2 text-sm font-black text-amber-400 transition-all duration-300 hover:gap-3 hover:text-amber-300"
                    >
                      Get a Quote
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 rounded-2xl border border-amber-500/20 bg-[#1b2833] px-5 py-7 text-center sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Bulk & Industrial Enquiries
          </p>

          <h3 className="mt-3 text-xl font-black text-white sm:text-2xl">
            Have Scrap Materials to Sell?
          </h3>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Send us your scrap photos, estimated quantity and site location
            to discuss a quotation.
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
                "Hello, I have bulk industrial scrap to sell. I would like to request a quotation."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="animated-border whatsapp-border w-full max-w-xs"
            >
              <span>WhatsApp for Quote ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
