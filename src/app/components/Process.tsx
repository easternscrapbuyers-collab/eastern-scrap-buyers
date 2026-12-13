import { processSteps } from "./site-data";

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-28 bg-[#101820] px-5 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            How It Works
          </p>

          <h2 className="mt-5 text-3xl font-black sm:text-4xl">
            Simple 4-Step Scrap Selling Process
          </h2>

          <p className="mt-5 leading-8 text-slate-300">
            We aim to make scrap collection and selling clear and convenient,
            from your first enquiry to material evaluation, collection,
            weighing and agreed payment.
          </p>
        </div>

        {/* Process Steps */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article
              key={step.number}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#1b2833] p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-500/60 hover:shadow-xl hover:shadow-black/20"
            >
              {/* Step Number */}
              <div className="flex items-center justify-between">
                <p className="text-5xl font-black tracking-tight text-amber-500/80 transition duration-300 group-hover:text-amber-400">
                  {step.number}
                </p>
              </div>

              {/* Step Content */}
              <h3 className="mt-7 text-xl font-black text-white transition group-hover:text-amber-400">
                {step.title}
              </h3>

              <p
                dir="rtl"
                lang="ar"
                className="mt-3 text-sm font-semibold text-amber-400"
              >
                {step.ar}
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {step.text}
              </p>

              {/* Bottom Accent */}
              <div className="mt-7 h-1 w-12 rounded-full bg-amber-500 transition-all duration-300 group-hover:w-20" />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
