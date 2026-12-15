import ContactForm from "./ContactForm";
import { BUSINESS } from "./site-data";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-[#101820] px-5 py-20 text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-[0.2em] text-amber-500">
            Contact Us
          </p>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Get a Scrap Valuation in Dammam
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-3 text-lg font-semibold text-amber-400"
          >
            احصل على تقييم للسكراب في الدمام
          </p>

          <p className="mt-5 leading-8 text-slate-300">
            Send your scrap details, material type, estimated quantity and
            location. Contact Eastern Scrapbuyers for a quotation.
          </p>
        </div>

        {/* Contact Content */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">

          {/* Contact Form */}
          <div className="rounded-2xl border border-white/10 bg-[#1b2833] p-5 sm:p-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}