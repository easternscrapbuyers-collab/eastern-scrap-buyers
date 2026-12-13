import { benefits } from "./site-data";

export default function Benefits() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#101820] px-5 py-16 text-white"
    >
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-amber-500">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Why Choose Eastern Scrapbuyers?
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-xl border border-white/10 bg-[#1b2833] p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-500 hover:bg-[#22313d] hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-500/10 text-3xl">
                {benefit.icon}
              </div>

              <h3 className="mt-5 text-lg font-bold text-white">
                {benefit.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                {benefit.text}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}