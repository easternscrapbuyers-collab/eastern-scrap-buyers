const workingDays = [
  { day: "Saturday", ar: "السبت", time: "7:00 AM – 6:00 PM" },
  { day: "Sunday", ar: "الأحد", time: "7:00 AM – 6:00 PM" },
  { day: "Monday", ar: "الإثنين", time: "7:00 AM – 6:00 PM" },
  { day: "Tuesday", ar: "الثلاثاء", time: "7:00 AM – 6:00 PM" },
  { day: "Wednesday", ar: "الأربعاء", time: "7:00 AM – 6:00 PM" },
  { day: "Thursday", ar: "الخميس", time: "7:00 AM – 6:00 PM" },
  { day: "Friday", ar: "الجمعة", time: "Off Day / عطلة رسمية" },
];

export default function WorkingHours() {
  return (
    <section className="bg-[#101820] px-5 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="text-center">
          <p className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Business Schedule
          </p>

          <h2 className="mt-5 text-3xl font-black sm:text-4xl">
            Our Working Hours
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-3 text-lg font-semibold text-amber-400"
          >
            ساعات العمل الرسمية
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
            Contact Eastern Scrapbuyers for scrap collection enquiries,
            material evaluation and industrial dismantling arrangements.
          </p>
        </div>

        {/* Working Hours Table */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#1b2833] shadow-xl">

          {/* Table Header */}
          <div className="hidden grid-cols-3 border-b border-white/10 bg-[#263541] px-6 py-4 text-sm font-black uppercase tracking-wider text-amber-400 sm:grid">
            <p>Day</p>
            <p className="col-span-2 text-right">Working Hours</p>
          </div>

          {/* Days */}
          {workingDays.map((item, index) => {
            const isFriday = item.day === "Friday";

            return (
              <div
                key={item.day}
                className={`grid grid-cols-1 gap-3 px-5 py-5 transition duration-300 sm:grid-cols-3 sm:items-center sm:px-6 ${
                  index !== workingDays.length - 1
                    ? "border-b border-white/10"
                    : ""
                } ${
                  isFriday
                    ? "bg-red-500/[0.06]"
                    : "hover:bg-white/[0.04]"
                }`}
              >
                {/* Day */}
                <div>
                  <p className="font-black text-white">
                    {item.day}
                  </p>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-1 text-sm text-slate-400"
                  >
                    {item.ar}
                  </p>
                </div>

                {/* Time */}
                <div className="sm:col-span-2 sm:text-right">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
                      isFriday
                        ? "bg-red-500/10 text-red-400"
                        : "bg-green-500/10 text-green-400"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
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

        {/* Bottom Note */}
        <p className="mt-6 text-center text-xs leading-6 text-slate-400">
          Working hours are subject to change. Please contact us to confirm
          collection availability.
        </p>

      </div>
    </section>
  );
}