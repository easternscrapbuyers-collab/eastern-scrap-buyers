
import { benefits } from "./site-data";

export default function Benefits() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="benefits-heading"
      className="relative isolate overflow-hidden bg-[#101820] px-5 py-12 text-white sm:py-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-amber-500/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-amber-500/[0.05] blur-[100px]" />

      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="badge badge-outline border-amber-500/30 bg-amber-500/[0.08] px-3 py-3 text-[10px] font-black tracking-[0.2em] text-amber-400">
            WHY CHOOSE US
          </span>

          <h2
            id="benefits-heading"
            className="mt-4 text-2xl font-black leading-tight sm:text-4xl"
          >
            Why Choose{" "}
            <span className="text-amber-400">Eastern Scrapbuyers?</span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
            A straightforward approach to bulk and industrial scrap buying.
          </p>
        </div>

        {/* Benefits cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className="benefit-card group relative min-w-0"
            >
              <div className="benefit-card-inner relative flex h-full min-h-[190px] flex-col rounded-[15px] p-4 sm:p-5">
                {/* Top row */}
                <div className="flex items-center justify-center">
                  <div className="benefit-icon flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/[0.08] text-amber-400 transition duration-300 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-[#101820]">
                    <span className="h-6 w-6">{benefit.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="mt-5">
                  <h3 className="text-base font-black leading-snug text-white sm:text-lg">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
                    {benefit.text}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="mt-auto flex items-center gap-2 pt-5">
                  <span className="h-[2px] w-7 rounded-full bg-amber-500 transition-all duration-300 group-hover:w-14" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    Eastern Scrapbuyers
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
