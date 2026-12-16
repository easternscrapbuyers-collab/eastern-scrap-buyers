
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import CurrentYear from "./CurrentYear";
import { BUSINESS } from "./site-data";
import Link from "next/link";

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
    href: "https://www.instagram.com/fdlmshtrykhrdfy/",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedinIn,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@EasternScrapbuyersDammam",
    icon: FaYoutube,
  },
];

export default function Footer() {
  return (
    <footer className="footer footer-horizontal bg-[#080f16] px-5 py-12 text-slate-400">
      <div className="mx-auto w-full max-w-7xl">

        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div className="sm:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-black tracking-tight text-amber-500">
                EASTERN
              </span>
              <span className="ml-1 text-2xl font-black tracking-tight text-white">
                SCRAPBUYERS
              </span>
            </Link>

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

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold text-white">
              Contact Information
            </h3>

            <div className="mt-5 flex flex-col gap-4 text-sm">
              <a
                href={`tel:${BUSINESS.phone}`}
                className="link link-hover hover:text-amber-400"
              >
                {BUSINESS.phone}
              </a>

              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link link-hover hover:text-amber-400"
              >
                WhatsApp Us ↗
              </a>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="link link-hover break-all hover:text-amber-400"
              >
                {BUSINESS.email}
              </a>

              <p className="max-w-xs leading-7">
                {BUSINESS.address}
              </p>
            </div>
          </div>

          {/* Policies & Social */}
          <div>
            <h3 className="text-base font-bold text-white">
              Quick Links
            </h3>

            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {policies.map((policy) => (
                <li key={policy.title}>
                  <Link
                    href={policy.href}
                    className="link link-hover hover:text-amber-400"
                  >
                    {policy.title}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-base font-bold text-white">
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
                    className="btn btn-square btn-sm border border-white/10 bg-white/5 text-white shadow-none transition duration-300 hover:-translate-y-1 hover:border-amber-500 hover:bg-amber-500 hover:text-[#101820]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © <CurrentYear /> Eastern Scrapbuyers. All Rights Reserved.
          </p>

          <p>
            Industrial & Commercial Scrap Buyer · Dammam, Saudi Arabia
          </p>
        </div>

      </div>
    </footer>
  );
}
