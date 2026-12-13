import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import CurrentYear from "./CurrentYear";
import { BUSINESS } from "./site-data";

const policies = [
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Terms & Conditions", href: "/terms-and-conditions" },
];

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedinIn,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    icon: FaYoutube,
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#080f16] px-5 py-14 text-slate-400">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div className="sm:col-span-2">
            <a href="#home" className="inline-block">
              <span className="text-2xl font-black text-amber-500">
                EASTERN
              </span>
              <span className="ml-1 text-2xl font-black text-white">
                SCRAPBUYERS
              </span>
            </a>

            <p className="mt-5 max-w-md text-sm leading-7">
              Eastern Scrapbuyers is an industrial and commercial
              scrap buyer in Dammam, Saudi Arabia. We purchase bulk
              iron, steel, copper, aluminum, brass, cables, batteries,
              machinery and industrial scrap. Contact us for
              quotations and collection arrangements.
            </p>

            <p
              dir="rtl"
              lang="ar"
              className="mt-4 max-w-md text-sm leading-7"
            >
              إيسترن لمشتري الخردة، متخصصون في شراء الخردة المعدنية
              والصناعية والتجارية في الدمام والمنطقة الشرقية،
              المملكة العربية السعودية.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Contact Information
            </h3>

            <div className="mt-5 space-y-3 text-sm">
              <a
                href={`tel:${BUSINESS.phone1}`}
                className="block transition hover:text-amber-400"
              >
                {BUSINESS.phone1}
              </a>

              <a
                href={`tel:${BUSINESS.phone2}`}
                className="block transition hover:text-amber-400"
              >
                {BUSINESS.phone2}
              </a>

              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition hover:text-amber-400"
              >
                WhatsApp Us ↗
              </a>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="block break-all transition hover:text-amber-400"
              >
                {BUSINESS.email}
              </a>

              <p className="leading-7">
                {BUSINESS.address}
              </p>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-bold text-amber-400 transition hover:text-amber-300"
              >
                View on Google Maps ↗
              </a>
            </div>
          </div>

          {/* Policies and Social */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Policy
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              {policies.map((policy) => (
                <li key={policy.title}>
                  <a
                    href={policy.href}
                    className="transition hover:text-amber-400"
                  >
                    {policy.title}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-lg font-bold text-white">
              Follow Us
            </h3>

            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition duration-300 hover:-translate-y-1 hover:border-amber-500 hover:bg-amber-500 hover:text-[#101820]"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center">
          <p>
            © <CurrentYear /> Eastern Scrapbuyers. All Rights Reserved.
          </p>

          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-amber-400"
          >
            Dammam, Saudi Arabia · Get Directions ↗
          </a>
        </div>

      </div>
    </footer>
  );
}