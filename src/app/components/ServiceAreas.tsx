import { areas, BUSINESS } from "./site-data";

export default function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="scroll-mt-28 bg-[#101820] px-5 py-20 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="locations-header mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Eastern Province Coverage
          </span>

          <h2 className="mt-5 text-3xl font-black sm:text-4xl">
            Areas We Serve in KSA
          </h2>

          <p className="mt-5 leading-8 text-slate-300">
            Fast scrap pickup, heavy machinery removal, and industrial
            demolition across major cities and industrial hubs.
            Contact us to confirm availability at your location.
          </p>
        </div>

        {/* Locations + Video */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">

          {/* Left Column: Locations */}
          <div className="flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {areas.map((area) => (
                <div
                  key={area}
                  className="flex min-h-[55px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-3 transition duration-300 hover:-translate-y-1 hover:border-amber-500/60 hover:bg-white/10"
                >
                  <span className="shrink-0 text-base text-amber-500">
                    📍
                  </span>

                  <span className="text-xs font-semibold leading-5 text-slate-100 sm:text-sm">
                    {area}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Full Video */}
          <div className="relative isolate w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">

            {/* Full Video - No Crop */}
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Industrial scrap buying and recycling video"
              className="block h-auto w-full object-contain"
            >
              <source
                src="https://scrapbuyerindammam.com/wp-content/uploads/2026/09/Scrap-Buyer-in-Dammam.mp4"
                type="video/mp4"
              />
              Your browser does not support HTML5 video.
            </video>

            {/* Bottom Overlay */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-4 pb-0">
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact us on WhatsApp"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-green-600 px-5 py-3 font-extrabold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-green-700 sm:px-6 sm:py-4"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01C17.18 3.03 14.69 2 12.04 2zM12.04 20.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31c-.82-1.31-1.25-2.83-1.25-4.38 0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42 1.56 1.56 2.41 3.63 2.41 5.82 0 4.54-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.13-1.47-.73-1.7-.82-.23-.09-.39.13-.56.13-.17.25-.64.82-.79.99-.15.17-.31.19-.56.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.39.11-.52.12-.12.25-.31.38-.47.13-.17.17-.28.25-.47.08-.19.04-.36-.02-.5-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.02 2.61.12.17 1.77 2.7 4.29 3.78.6.26 1.07.42 1.44.54.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29z" />
                </svg>

                Quick WhatsApp ↗
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}