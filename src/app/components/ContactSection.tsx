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

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#1b2833] p-7">
              <h3 className="text-2xl font-black">
                Contact Information
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Reach out through the following contact details for scrap
                buying and collection enquiries.
              </p>

              <div className="mt-7 space-y-6">

                {/* Address */}
                <div>
                  <p className="text-sm font-bold text-amber-400">
                    Office & Yard Address
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    {BUSINESS.address}
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <p className="text-sm font-bold text-amber-400">
                    Phone Numbers
                  </p>

                  <a
                    href={`tel:${BUSINESS.phone1}`}
                    className="mt-2 block text-slate-200 transition hover:text-amber-400"
                  >
                    +966 57 847 0795
                  </a>

                  <a
                    href={`tel:${BUSINESS.phone2}`}
                    className="mt-2 block text-slate-200 transition hover:text-amber-400"
                  >
                    +966 54 181 8766
                  </a>
                </div>

                {/* WhatsApp */}
                <div>
                  <p className="text-sm font-bold text-amber-400">
                    WhatsApp
                  </p>

                  <a
                    href={`https://wa.me/${BUSINESS.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-slate-200 transition hover:text-green-400"
                  >
                    +966 54 181 8766 ↗
                  </a>
                </div>

                {/* Email */}
                <div>
                  <p className="text-sm font-bold text-amber-400">
                    Email Address
                  </p>

                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="mt-2 inline-block break-all text-slate-200 transition hover:text-amber-400"
                  >
                    {BUSINESS.email}
                  </a>
                </div>

                {/* Working Hours */}
                <div>
                  <p className="text-sm font-bold text-amber-400">
                    Working Hours
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    Saturday – Thursday: 7:00 AM – 6:00 PM
                    <br />
                    Friday: Off Day
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1b2833]">
              <iframe
                title="Eastern Scrapbuyers location in Dammam"
                src={BUSINESS.mapsEmbed}
                width="100%"
                height="340"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 text-center font-bold text-amber-400 transition hover:bg-white/5 hover:text-amber-300"
              >
                Open Location in Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}