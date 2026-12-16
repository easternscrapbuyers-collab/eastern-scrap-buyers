
import { processSteps } from "./site-data";

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-28 bg-[#101820] px-5 py-14 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="badge badge-outline border-amber-500/30 bg-amber-500/10 px-4 py-3 text-amber-400">
            HOW IT WORKS
          </span>

          <h2
            id="process-heading"
            className="mt-4 text-2xl font-black sm:text-4xl"
          >
            Simple 4-Step Scrap Selling Process
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A simple process to discuss your scrap, receive an evaluation
            and arrange collection and payment.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <article key={step.number} className="process-card group">
              <div className="process-card-inner">

                <h3 className="mt-5 text-lg font-black text-white transition-colors group-hover:text-amber-400">
                  {step.title}
                </h3>

                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-2 text-sm font-semibold text-amber-400"
                >
                  {step.ar}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {step.text}
                </p>

                <div className="mt-5 h-1 w-10 rounded-full bg-amber-500/70 transition-all duration-300 group-hover:w-16" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
