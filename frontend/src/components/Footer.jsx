import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Linkedin, MessageCircle, Youtube } from "lucide-react";
import PreferredSourceBadge from "./PreferredSourceBadge";
import HeaderLogo from "./site/HeaderLogo";
import InfovionLogo from "./site/InfovionLogo";
import { COMPANY, fullAddress, jmsTrial, wa } from "../Data/company";
import { FOOTER_COLUMNS } from "../Data/siteLinks";
import { productOf } from "../lib/sections";

// Standards the work is built to, each linked to the page that explains it
const BADGES = [
  ["GIGW 3.0", "/government"],
  ["WCAG 2.1 AA", "/wcag-accessibility-audit"],
  ["DPDP Act", "/dpdp-compliance"],
];

function XIcon({ className }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
}

const SOCIAL = [
  [COMPANY.socials.linkedin, "LinkedIn", Linkedin],
  [COMPANY.socials.instagram, "Instagram", Instagram],
  [COMPANY.socials.facebook, "Facebook", Facebook],
  [COMPANY.socials.youtube, "YouTube", Youtube],
  [COMPANY.socials.x, "X", XIcon],
];

// The band above the footer: the company call to action, or the product's own inside product pages
const BANDS = {
  company: ["Ready to build your system?", "Share the workflow, the tools you run today and the outcome you need. A written scope and a fixed price follow within two business days.", ["/contact", "Discuss a project"], "Hello Infovion, I'd like to discuss a software project."],
  school: ["Evaluate Infovion School ERP with your school's data", "30-day free trial. No payment details required.", ["/free-trial", "Start free trial"], "Hello Infovion, I'd like to know more about Infovion School ERP."],
  jms: ["See Infovion JMS for your shop", "Free demo on a call. Billing, tags, girvi, gold schemes and orders, in 10 Indian languages.", jmsTrial(), "Hello Infovion, I'd like a demo of Infovion JMS."],
  cyvion: ["See Cyvion work on your own alerts", "Early access. A demonstration on a call, on your alert sources.", ["/contact?interest=cyvion", "Request a demo"], "Hello Infovion, I'd like a demo of Cyvion."],
};
// The home page ends with its own closing call to action; these pages are the form itself
const NO_BAND = ["/", "/free-trial", "/contact", "/company-profile"];

const Go = ({ to, className, children }) =>
  to.startsWith("http") ? <a href={to} className={className}>{children}</a> : <Link to={to} className={className}>{children}</Link>;

function Col({ id, title, links }) {
  return (
    <nav aria-labelledby={`footer-${id}`}>
      <h2 id={`footer-${id}`} className="ftr-head mb-5">{title}</h2>
      <ul className="space-y-2.5">
        {links.map(([to, label]) => (
          <li key={to}><Link to={to} className="ftr-link text-[13.5px] leading-snug">{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  const path = pathname.replace(/(.)\/+$/, "$1");
  const band = NO_BAND.includes(path) ? null : BANDS[productOf(path) ?? "company"];

  return (
    <footer className="ftr relative print:hidden">
      {band && (
        <div className="ftr-band border-b border-white/[0.08]">
          <div className="arch-wrap flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="display text-[30px] leading-[1.1] sm:text-[38px]">{band[0]}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#94A3B8]">{band[1]}</p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-3">
              <Go to={band[2][0]} className="btn-a inline-flex items-center gap-2 px-5 py-3 text-[14px]">{band[2][1]} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Go>
              <a href={wa(band[3])} className="btn-b inline-flex items-center gap-2 px-5 py-3 text-[14px]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="arch-wrap py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] lg:gap-x-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:pr-6">
            <Link to="/" className="logo-link inline-block rounded-[4px]" aria-label="Infovion Technologies — Home">
              <HeaderLogo className="h-12 w-auto" />
            </Link>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed">
              AI-native product engineering from India: custom software, ERP, private AI agents and automation for enterprises and growing companies in India and abroad.
            </p>
            <address className="mt-6 space-y-1.5 text-[13px] not-italic">
              <p className="ftr-ink font-medium">Headquarters: Pune, India</p>
              <p className="max-w-xs leading-relaxed">{fullAddress()}</p>
              <a href={`mailto:${COMPANY.email}`} className="ftr-link block pt-2 font-mono text-[12.5px]">{COMPANY.email}</a>
              <a href={COMPANY.phoneHref} className="ftr-link block font-mono text-[12.5px]">{COMPANY.phone}</a>
            </address>
            <p className="mt-6 font-mono text-[11.5px] text-[#788598]">
              <Link to="/company-profile" className="ftr-link">MSME (Udyam) {COMPANY.udyam}</Link>
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Standards we build to">
              {BADGES.map(([t, to]) => <li key={t}><Link to={to} className="ftr-badge inline-block">{t}</Link></li>)}
            </ul>
            <div className="mt-6 flex gap-2">
              {SOCIAL.map(([href, label, I]) => (
                <a key={label} href={href} aria-label={`Infovion on ${label}`} target="_blank" rel="noopener noreferrer"
                  className="ftr-icon flex h-9 w-9 items-center justify-center">
                  <I className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((c) => <Col key={c.id} {...c} />)}
        </div>

        <div className="mt-12 flex justify-start">
          <PreferredSourceBadge from="footer" />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-[12.5px] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="flex gap-5">
            <Link to="/privacy-policy" className="ftr-link">Privacy Policy</Link>
            <Link to="/terms-of-service" className="ftr-link">Terms of Service</Link>
            <Link to="/sitemap" className="ftr-link">Sitemap</Link>
          </p>
        </div>
      </div>

      {/* The wordmark across the foot of the page: whole letters, fading out downwards */}
      <div className="arch-wrap pb-4" aria-hidden="true">
        <InfovionLogo variant="wordmark" className="ftr-word w-full" />
      </div>
    </footer>
  );
}
