import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import PreferredSourceBadge from "./PreferredSourceBadge";
import { HEALTHCARE_LINKS, OFFSHORE_LINKS, SECTOR_LINKS, SERVICE_LINKS as SERVICES, STACK_AUDIENCE_LINKS } from "../Data/siteIndex";
import { COMPANY, fullAddress, jmsTrial } from "../Data/company";
import { SHOWCASE, showcasePath } from "../Data/showcase";
import { productOf } from "../lib/sections";


const PRODUCT_LINKS = [
  ["/school-management-software", "Infovion School ERP", true],
  ["/school-management-software/features", "Features"],
  ["/school-management-software/pricing", "Pricing"],
  ["/free-trial", "Free trial"],
  ["/free-tools/transfer-certificate", "Free certificate tools"],
  ["/school-management-software-maharashtra", "For Maharashtra schools"],
  ["/fee-management-software-for-schools", "Fee management"],
  ["/school-attendance-app", "Attendance app"],
  ["/school-transport-management-software", "School transport"],
  ["/cyvion", "Cyvion (security operations)", true],
  ["/cyvion/ai-soc-analyst", "AI SOC analyst"],
  ["/cyvion/exposure-management", "Exposure management"],
  ["/cyvion/banks-financial-services", "For banks and finance"],
  ["/jewellery-management-software", "Infovion JMS", true],
  ["/jewellery-billing-software", "Jewellery billing software"],
  ["/jewellery-barcode-software", "Jewellery barcode software"],
  ["/jewellery-software-uae", "Jewellery software UAE"],
  ["/girvi-software", "Girvi software"],
  ["/infovion-jms-features", "Infovion JMS: all features"],
  ["/gold-scheme-software", "Gold scheme software"],
  ["/karigar-management-software", "Orders and karigar"],
  ["/jewellery-gst-software", "GST for jewellers"],
  ["/jewellery-software-in-indian-languages", "Jewellery software in Indian languages"],
  ["/money-lending-software", "Money lending software"],
  ["/jewellery-software-with-tally", "Jewellery software with Tally"],
  ["/gold-price-calculator", "Gold price calculator"],
  ["/girvi-interest-calculator", "Girvi interest calculator"],
  ["/jewellery-bill-formats", "Free jewellery bill formats"],
  ["/gst-on-gold-jewellery", "GST on gold jewellery"],
  ["/uae-vat-on-gold", "UAE VAT on gold"],
  ["/jewellery-software-comparison", "Jewellery software compared"],
];

const COMPANY_LINKS = [
  ["/about", "About us"],
  ["/why-infovion", "Why Infovion"],
  ["/questions", "Questions, answered"],
  ["/how-we-work", "How we work"],
  ["/case-studies", "Our work"],
  ["/free-tools", "Free tools"],
  ["/industries", "Industries"],
  ["/government", "Government"],
  ["/company-profile", "Company profile"],
  ["/blog", "Blog"],
  ["/videos", "Videos"],
  ["/contact", "Contact"],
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

// The call to action above the footer depends on which part of the site the visitor is in
const STRIPS = {
  school: ["Evaluate Infovion School ERP with your school's data", "30-day free trial. No payment details required.", ["/free-trial", "Start free trial"]],
  jms: ["See Infovion JMS for your shop", "Free demo on a call. Billing, tags, girvi, gold schemes and orders, in 10 Indian languages.", jmsTrial()],
  cyvion: ["See Cyvion work on your own alerts", "Early access. A demonstration on a call, on your alert sources.", ["/contact?interest=cyvion", "Request a demo"]],
  company: ["Planning a software project?", "Share your requirements. We respond within one business day.", ["/contact", "Contact us"]],
};
const NO_STRIP = ["/", "/free-trial", "/contact", "/company-profile"];

function Col({ id, title, links }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{title}</h2>
      <ul className="space-y-2.5">
        {links.map(([to, label, strong]) => (
          <li key={to}>
            <Link to={to} className={`text-sm transition-colors hover:text-white ${strong ? "font-semibold text-slate-200" : "text-slate-400"}`}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  const path = pathname.replace(/(.)\/+$/, "$1");
  const strip = NO_STRIP.includes(path) || path.startsWith("/services/") ? null : STRIPS[productOf(path) ?? "company"];
  return (
    <footer className="glow-top relative overflow-hidden border-t border-white/10 bg-[#020409]/95 print:hidden">
      {strip && (
        <div className="border-b border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-semibold text-white">{strip[0]}</p>
              <p className="mt-1 text-sm text-slate-400">{strip[1]}</p>
            </div>
            {strip[2][0].startsWith("http") ? (
              <a href={strip[2][0]} className="btn-primary inline-flex flex-shrink-0 items-center gap-2 px-6 py-3 text-sm font-semibold">
                {strip[2][1]} <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <Link to={strip[2][0]} className="btn-primary inline-flex flex-shrink-0 items-center gap-2 px-6 py-3 text-sm font-semibold">
                {strip[2][1]} <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.9fr]">
          <div>
            <Link to="/" className="mb-6 inline-block" aria-label="Infovion Technologies, home">
              <img src="/brand/infovion-logo.webp" alt="Infovion" width="342" height="261" loading="lazy" className="h-20 w-auto" />
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-slate-400">
              Infovion Technologies is a software development company in India, headquartered in Pune. We build custom software, web and mobile
              applications, ERP and SaaS platforms, and develop Infovion School ERP, Infovion JMS and Cyvion.
            </p>
            <address className="space-y-2.5 not-italic">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white"><Mail className="h-4 w-4 flex-shrink-0 text-teal-300" />{COMPANY.email}</a>
              <a href={COMPANY.phoneHref} className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white"><Phone className="h-4 w-4 flex-shrink-0 text-teal-300" />{COMPANY.phone}</a>
              <p className="flex items-start gap-2.5 text-sm text-slate-400"><MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-300" />{fullAddress()}</p>
            </address>
            <div className="mt-6 flex gap-2.5">
              {SOCIAL.map(([href, label, I]) => (
                <a key={label} href={href} aria-label={`Infovion on ${label}`} target="_blank" rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-slate-300 transition-colors hover:border-white/30 hover:text-white">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-md border border-white/10 px-3.5 py-3">
              <img src="/msme-logo.webp" width="60" height="40" loading="lazy" alt="MSME, Ministry of Micro, Small & Medium Enterprises, Government of India" className="h-10 w-auto flex-shrink-0 rounded-lg bg-white p-1" />
              <div>
                <p className="text-xs font-semibold text-white/85">MSME registered</p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">{COMPANY.udyam}</p>
              </div>
            </div>
          </div>

          <Col id="footer-services" title="Services" links={[...SERVICES.map((s) => [`/services/${s.slug}`, s.name]), ["/healthcare-software-development", "Healthcare software"], ["/government", "E-governance"]]} />
          <Col id="footer-products" title="Products" links={PRODUCT_LINKS} />
          <div className="space-y-8">
            <Col id="footer-company" title="Company" links={COMPANY_LINKS} />
            <div className="space-y-3">
              <PreferredSourceBadge from="footer" />
            </div>
          </div>
        </div>

        <nav aria-label="Free tools and solution blueprints" className="mt-12 space-y-3 border-t border-white/10 pt-6 text-sm">
          <p className="text-slate-400">
            <Link to="/free-tools" className="font-semibold text-slate-200 hover:text-white">Free tools</Link>
            <span className="text-slate-400">: </span>
            {[["/app-development-cost-calculator", "App development cost calculator"], ["/software-development-cost-calculator", "Software cost calculator"], ["/hire-developers-india-cost-calculator", "Hire developers in India: cost"], ["/ai-automation-roi-calculator", "AI automation ROI calculator"], ["/gold-price-calculator", "Gold price calculator"], ["/jewellery-bill-formats", "Jewellery bill formats"]].map(([to, t], i) => (
              <React.Fragment key={to}>{i > 0 && <span className="text-slate-600"> · </span>}<Link to={to} className="text-slate-400 hover:text-white">{t}</Link></React.Fragment>
            ))}
          </p>
          <p className="text-slate-400">
            <Link to="/case-studies#blueprints" className="font-semibold text-slate-200 hover:text-white">Solution blueprints</Link>
            <span className="text-slate-400">: </span>
            {SHOWCASE.map((p, i) => (
              <React.Fragment key={p.slug}>{i > 0 && <span className="text-slate-600"> · </span>}<Link to={showcasePath(p)} className="text-slate-400 hover:text-white">{p.short}</Link></React.Fragment>
            ))}
          </p>
        </nav>

        <nav aria-label="Industries and audits" className="mt-6 border-t border-white/10 pt-6 text-sm">
          <p className="text-slate-400">
            <Link to="/industries" className="font-semibold text-slate-200 hover:text-white">Industries</Link>
            <span className="text-slate-500">: </span>
            {[...SECTOR_LINKS, ...HEALTHCARE_LINKS.filter(([slug]) => ["wcag-accessibility-audit", "dpdp-compliance", "hospital-management-system-development"].includes(slug)).map(([, path, nav]) => [path, nav]), ["/cyvion/banks-financial-services", "Banks and finance"]].map(([to, t], i) => (
              <React.Fragment key={to}>{i > 0 && <span className="text-slate-600"> · </span>}<Link to={to} className="text-slate-400 hover:text-white">{t}</Link></React.Fragment>
            ))}
          </p>
        </nav>

        <nav aria-label="Technologies, small businesses and agencies" className="mt-6 border-t border-white/10 pt-6 text-sm">
          <p className="text-slate-400">
            <Link to="/services" className="font-semibold text-slate-200 hover:text-white">Technologies and partners</Link>
            <span className="text-slate-500">: </span>
            {STACK_AUDIENCE_LINKS.map(([path, nav], i) => (
              <React.Fragment key={path}>{i > 0 && <span className="text-slate-600"> · </span>}<Link to={path} className="text-slate-400 hover:text-white">{nav}</Link></React.Fragment>
            ))}
          </p>
        </nav>

        <nav aria-label="Clients outside India" className="mt-6 border-t border-white/10 pt-6 text-sm">
          <p className="text-slate-400">
            <Link to="/services/offshore-software-development-india" className="font-semibold text-slate-200 hover:text-white">Outsourcing software development to India</Link>
            <span className="text-slate-400"> for clients in </span>
            {OFFSHORE_LINKS.map(([slug, path, nav], i) => (
              <React.Fragment key={slug}>
                {i > 0 && <span className="text-slate-600"> · </span>}
                <Link to={path} className="text-slate-400 hover:text-white">{nav}</Link>
              </React.Fragment>
            ))}
            <span className="text-slate-400"> · </span>
            <a href={COMPANY.socials.upwork} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white">Hire us on Upwork</a>
            <span className="text-slate-400"> · WhatsApp </span>
            <a href={`https://wa.me/${COMPANY.whatsappNumber}`} className="text-slate-300 hover:text-white">{COMPANY.whatsapp}</a>
          </p>
        </nav>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-white">Terms</Link>
            <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
          </p>
        </div>
      </div>
      <p aria-hidden="true" className="wordmark pointer-events-none -mb-[0.08em] text-center text-[19.5vw]">INFOVION</p>
    </footer>
  );
}
