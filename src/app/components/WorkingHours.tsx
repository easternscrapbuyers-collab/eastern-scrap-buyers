
const workingDays = [
  { day: "Saturday", ar: "السبت", time: "7:00 AM – 10:00 PM" },
  { day: "Sunday", ar: "الأحد", time: "7:00 AM – 10:00 PM" },
  { day: "Monday", ar: "الإثنين", time: "7:00 AM – 10:00 PM" },
  { day: "Tuesday", ar: "الثلاثاء", time: "7:00 AM – 10:00 PM" },
  { day: "Wednesday", ar: "الأربعاء", time: "7:00 AM – 10:00 PM" },
  { day: "Thursday", ar: "الخميس", time: "7:00 AM – 10:00 PM" },
  { day: "Friday", ar: "الجمعة", time: "Off Day / عطلة رسمية" },
];

import { BUSINESS } from "./site-data";

export default function WorkingHours() {
  return (
    <section
      id="working-hours"
      aria-labelledby="working-hours-heading"
      className="scroll-mt-28 bg-[#101820] px-5 py-12 text-white sm:py-16"
    >
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-7 text-center">
          <span className="badge badge-outline border-amber-500/40 bg-amber-500/10 text-amber-400">
            BUSINESS HOURS
          </span>

          <h2
            id="working-hours-heading"
            className="mt-3 text-2xl font-black sm:text-3xl"
          >
            Our Working Hours
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-1 font-semibold text-amber-400"
          >
            ساعات العمل الرسمية
          </p>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            Scrap collection, bulk metal evaluation and industrial
            dismantling services across Dammam and Eastern Province.
          </p>
        </div>

        {/* Hours Card */}
        <div className="card overflow-hidden border border-white/10 bg-[#1b2833] shadow-xl">

          <div className="grid grid-cols-[1fr_auto] border-b border-white/10 bg-[#263541] px-4 py-3 text-xs font-bold uppercase tracking-wider text-amber-400 sm:px-6">
            <span>Day / اليوم</span>
            <span>Working Hours / ساعات العمل</span>
          </div>

          <div className="divide-y divide-white/10">
            {workingDays.map((item) => {
              const isFriday = item.day === "Friday";

              return (
                <div
                  key={item.day}
                  className={`grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 transition hover:bg-white/[0.03] sm:px-6 ${
                    isFriday ? "bg-red-500/[0.04]" : ""
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-white">
                      {item.day}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-xs text-slate-400"
                    >
                      {item.ar}
                    </p>
                  </div>

                  <div className="text-right">
                    <span
                      className={`badge badge-sm gap-1.5 border-0 font-bold ${
                        isFriday
                          ? "bg-red-500/10 text-red-400"
                          : "bg-green-500/10 text-green-400"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isFriday ? "bg-red-400" : "bg-green-400"
                        }`}
                      />
                      {item.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Support */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#15212b] px-4 py-3 sm:px-6">
            <span className="text-sm font-bold text-white">
              24/7 WhatsApp Support
            </span>
            <span className="badge border-0 bg-green-500/10 text-green-400">
              <span className="relative mr-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Available
            </span>
          </div>
        </div>

        {/* Compact CTA */}
        <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4 sm:flex-row sm:px-6">
          <div className="text-center sm:text-left">
            <h3 className="text-base font-black text-white">
              Ready for Scrap Pickup & Dismantling?
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Contact our team to arrange industrial scrap collection in Dammam.
            </p>
          </div>

          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book scrap pickup through WhatsApp"
            className="animated-border whatsapp-border w-full sm:w-auto"
          >
            <span>Book Scrap Pickup ↗</span>
          </a>
        </div>

        <p className="mt-4 text-center text-[11px] text-slate-500">
          Friday closed. Collection arrangements are subject to availability.
        </p>

      </div>
    </section>
  );
}
