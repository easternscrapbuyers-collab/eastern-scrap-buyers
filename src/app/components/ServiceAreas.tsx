
import { areas, BUSINESS } from "./site-data";

export default function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="scroll-mt-28 bg-[#101820] px-4 py-14 text-white sm:px-5 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">

          <div className="badge badge-outline border-amber-500/40 bg-amber-500/10 px-4 py-3.5 text-[10px] font-bold tracking-[0.18em] text-amber-400 sm:text-xs">
            EASTERN PROVINCE COVERAGE
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
            Areas We Serve in KSA
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-2 text-lg font-bold text-amber-300"
          >
            المناطق التي نخدمها في المملكة العربية السعودية
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Bulk scrap buying, industrial waste removal, machinery
            removal and demolition services across major cities
            and industrial areas in Saudi Arabia.
          </p>

        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">

          {/* LEFT: SERVICE LOCATIONS */}
          <div className="card border border-white/10 bg-[#0b1420] shadow-xl">

            <div className="card-body p-4 sm:p-5">

              {/* CARD TITLE */}
              <div className="mb-2">
                <h3 className="text-lg font-black text-white sm:text-xl">
                  Our Service Locations
                </h3>

                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-1 text-sm font-medium text-slate-400"
                >
                  مناطق تقديم خدماتنا
                </p>
              </div>

              <div className="divider my-0 before:bg-white/10 after:bg-white/10" />

              {/* AREA GRID */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                {areas.map((area) => (
                  <div
                    key={area.en}
                    className="group flex min-h-[48px] items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-white/[0.035] px-3 py-2 transition-all duration-300 hover:border-amber-500/40 hover:bg-amber-500/[0.08]"
                  >

                    {/* ENGLISH */}
                    <span className="min-w-0 text-xs font-semibold leading-5 text-slate-200 transition-colors group-hover:text-amber-300 sm:text-[13px]">
                      {area.en}
                    </span>

                    {/* ARABIC */}
                    <span
                      dir="rtl"
                      lang="ar"
                      className="shrink-0 text-right text-xs font-semibold text-amber-300/80 sm:text-[13px]"
                    >
                      {area.ar}
                    </span>

                  </div>
                ))}

              </div>

              {/* LOCATION NOTE */}
              <div className="mt-3 rounded-lg border border-amber-500/15 bg-amber-500/[0.05] px-3 py-3 text-center">

                <p className="text-xs leading-5 text-slate-300">
                  Your location is not listed? Contact us to check availability.
                </p>

                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-1 text-xs text-amber-300"
                >
                  منطقتك غير مدرجة؟ تواصل معنا للتحقق من توفر الخدمة.
                </p>

              </div>

            </div>
          </div>

          {/* RIGHT: VIDEO + WHATSAPP */}
          <div className="flex flex-col gap-0">

            {/* VIDEO CARD */}
            <div className="card overflow-hidden border border-white/10 bg-black shadow-2xl">

              <div className="relative">

                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Eastern Scrapbuyers industrial scrap buying and recycling video"
                  className="block h-auto w-full object-contain"
                >
                  <source
                    src="/Eastern_Scrapbuyers_Promo.mp4"
                    type="video/mp4"
                  />

                  Your browser does not support HTML5 video.
                </video>

                {/* VIDEO TOP LABEL */}
                <div className="absolute left-3 top-3">
                  <div className="badge border border-white/15 bg-black/65 text-[10px] font-bold text-white backdrop-blur-md">
                    EASTERN SCRAPBUYERS
                  </div>
                </div>

              </div>

            </div>

            {/* WHATSAPP CTA BELOW VIDEO */}
            <div className="card mt-3 border border-green-500/20 bg-[#0b1b18] shadow-lg shadow-green-950/20">

              <div className="card-body flex-row items-center justify-between gap-3 p-3 sm:p-4">

                <div className="min-w-0">

                  <h3 className="text-sm font-extrabold text-white sm:text-base">
                    Need a Scrap Quotation?
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Contact us for fast pickup and competitive prices.
                  </p>

                </div>

                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact Eastern Scrapbuyers on WhatsApp"
                  className="btn btn-success min-h-11 shrink-0 rounded-xl border border-green-400/30 bg-green-600 px-3 text-xs font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-green-500 hover:shadow-green-500/25 sm:px-5 sm:text-sm"
                >

                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01C17.18 3.03 14.69 2 12.04 2zM12.04 20.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31c-.82-1.31-1.25-2.83-1.25-4.38 0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42 1.56 1.56 2.41 3.63 2.41 5.82 0 4.54-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.13-1.47-.73-1.7-.82-.23-.09-.39.13-.56.13-.17.25-.64.82-.79.99-.15.17-.31.19-.56.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.39.11-.52.12-.12.25-.31.38-.47.13-.17.17-.28.25-.47.08-.19.04-.36-.02-.5-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.02 2.61.12.17 1.77 2.7 4.29 3.78.6.26 1.07.42 1.44.54.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29z" />
                  </svg>

                  WhatsApp ↗

                </a>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
