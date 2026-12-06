import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import PreferredSourceBadge from "./PreferredSourceBadge";
import InfovionLogo from "./site/InfovionLogo";
import { HEALTHCARE_LINKS, OFFSHORE_LINKS, SECTOR_LINKS, SERVICE_LINKS as SERVICES, STACK_AUDIENCE_LINKS } from "../Data/siteIndex";
import { COMPANY, fullAddress, jmsTrial } from "../Data/company";
import { SHOWCASE, showcasePath } from "../Data/showcase";
import { productOf } from "../lib/sections";
import { loadGsap, prefersReduced } from "../lib/motion";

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

// Standards the work is built to, each linked to the page that explains it
const COMPLIANCE = [
  ["GIGW 3.0", "Government website guidelines", "/government"],
  ["WCAG 2.1 AA", "Accessibility, audited", "/wcag-accessibility-audit"],
  ["DPDP Act, 2023", "Personal data protection", "/dpdp-compliance"],
  ["Udyam MSME", COMPANY.udyam, "/company-profile"],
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
  company: ["Planning a software project?", "Share your requirements. We respond within one business day.", ["/contact", "Discuss a project"]],
};
const NO_STRIP = ["/", "/free-trial", "/contact", "/company-profile"];

function Col({ id, title, links }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="idx mb-5">{title}</h2>
      <ul className="space-y-2">
        {links.map(([to, label, strong]) => (
          <li key={to}>
            <Link to={to} className={`ftr-link text-[13.5px] leading-snug ${strong ? "ftr-strong mt-3 inline-block font-semibold first:mt-0" : ""}`}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const Row = ({ label, children }) => (
  <p className="ftr-row border-t pt-5 text-[13px] leading-relaxed">
    {label}
    {children}
  </p>
);
const Sep = () => <span className="ftr-sep" aria-hidden="true"> · </span>;

export default function Footer({ theme = "light" }) {
  const { pathname } = useLocation();
  const path = pathname.replace(/(.)\/+$/, "$1");
  const strip = NO_STRIP.includes(path) || path.startsWith("/services/") ? null : STRIPS[productOf(path) ?? "company"];
  const word = useRef(null);

  // The wordmark rises out of the bottom edge once, as the footer comes into view
  useEffect(() => {
    const el = word.current;
    if (!el || prefersReduced()) return undefined;
    let ctx;
    let alive = true;
    loadGsap().then(({ gsap }) => {
      if (!alive) return;
      ctx = gsap.context(() => {
        gsap.fromTo(el.querySelectorAll("path"), { yPercent: 100 }, {
          yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        });
      });
    });
    return () => { alive = false; ctx?.revert(); };
  }, []);

  return (
    <footer className="ftr relative overflow-hidden print:hidden" data-theme={theme}>
      {strip && (
        <div className="ftr-line border-b">
          <div className="arch-wrap flex flex-col items-start justify-between gap-5 py-10 sm:flex-row sm:items-center">
            <div>
              <p className="ftr-ink text-[19px] font-semibold tracking-[-0.02em]">{strip[0]}</p>
              <p className="mt-1 text-[14px]">{strip[1]}</p>
            </div>
            {strip[2][0].startsWith("http") ? (
              <a href={strip[2][0]} className="btn-a inline-flex flex-shrink-0 items-center gap-2 px-5 py-3 text-[14px]">{strip[2][1]} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            ) : (
              <Link to={strip[2][0]} className="btn-a inline-flex flex-shrink-0 items-center gap-2 px-5 py-3 text-[14px]">{strip[2][1]} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            )}
          </div>
        </div>
      )}

      {/* Standards and registration */}
      <div className="ftr-line border-b">
        <ul className="arch-wrap grid grid-cols-2 lg:grid-cols-4" aria-label="Standards and registration">
          {COMPLIANCE.map(([t, d, to], i) => (
            <li key={t} className={`ftr-line border-b py-6 lg:border-b-0 ${i % 2 ? "pl-5 sm:pl-8" : "pr-5"} ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 ? "border-l" : ""}`}>
              <Link to={to} className="group block">
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="ftr-ink mt-3 block text-[15px] font-semibold tracking-[-0.01em] group-hover:underline">{t}</span>
                <span className={`mt-1 block text-[12.5px] ${t === "Udyam MSME" ? "font-mono" : ""}`}>{d}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="arch-wrap py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4 lg:pr-10">
            <Link to="/" className="logo-link ftr-ink inline-block rounded-[4px]" aria-label="Infovion Technologies — Home">
              <InfovionLogo variant="lockup" className="h-9 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed">
              Infovion Technologies is a software development company in India, headquartered in Pune. We build custom software, web and mobile
              applications, ERP and SaaS platforms, and develop Infovion School ERP, Infovion JMS and Cyvion.
            </p>
            <address className="mt-6 space-y-2 text-[13.5px] not-italic">
              <a href={`mailto:${COMPANY.email}`} className="ftr-link block font-mono text-[12.5px]">{COMPANY.email}</a>
              <a href={COMPANY.phoneHref} className="ftr-link block font-mono text-[12.5px]">{COMPANY.phone}</a>
              <p className="max-w-xs leading-relaxed">{fullAddress()}</p>
            </address>
            <div className="mt-6 flex gap-2">
              {SOCIAL.map(([href, label, I]) => (
                <a key={label} href={href} aria-label={`Infovion on ${label}`} target="_blank" rel="noopener noreferrer"
                  className="ftr-icon flex h-9 w-9 items-center justify-center rounded-[4px] border">
                  <I className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
            <div className="ftr-line mt-6 flex items-center gap-3 rounded-[4px] border px-3.5 py-3">
              <img src="/msme-logo.webp" width="60" height="40" loading="lazy" alt="MSME, Ministry of Micro, Small & Medium Enterprises, Government of India" className="h-10 w-auto flex-shrink-0 rounded-[3px] bg-[#fff] p-1" />
              <div>
                <p className="ftr-ink text-[12.5px] font-semibold">MSME registered</p>
                <p className="mt-0.5 font-mono text-[11px]">{COMPANY.udyam}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3"><Col id="footer-services" title="Services" links={[...SERVICES.map((s) => [`/services/${s.slug}`, s.name]), ["/healthcare-software-development", "Healthcare software"], ["/government", "E-governance"]]} /></div>
          <div className="lg:col-span-3"><Col id="footer-products" title="Products" links={PRODUCT_LINKS} /></div>
          <div className="space-y-8 lg:col-span-2">
            <Col id="footer-company" title="Company" links={COMPANY_LINKS} />
            <PreferredSourceBadge from="footer" />
          </div>
        </div>

        <div className="mt-14 space-y-5">
          <nav aria-label="Free tools and solution blueprints" className="space-y-5">
            <Row label={<><Link to="/free-tools" className="ftr-link ftr-strong font-semibold">Free tools</Link><span>: </span></>}>
              {[["/app-development-cost-calculator", "App development cost calculator"], ["/software-development-cost-calculator", "Software cost calculator"], ["/hire-developers-india-cost-calculator", "Hire developers in India: cost"], ["/ai-automation-roi-calculator", "AI automation ROI calculator"], ["/gold-price-calculator", "Gold price calculator"], ["/jewellery-bill-formats", "Jewellery bill formats"]].map(([to, t], i) => (
                <React.Fragment key={to}>{i > 0 && <Sep />}<Link to={to} className="ftr-link">{t}</Link></React.Fragment>
              ))}
            </Row>
            <Row label={<><Link to="/case-studies#blueprints" className="ftr-link ftr-strong font-semibold">Solution blueprints</Link><span>: </span></>}>
              {SHOWCASE.map((p, i) => (
                <React.Fragment key={p.slug}>{i > 0 && <Sep />}<Link to={showcasePath(p)} className="ftr-link">{p.short}</Link></React.Fragment>
              ))}
            </Row>
          </nav>
          <nav aria-label="Industries and audits">
            <Row label={<><Link to="/industries" className="ftr-link ftr-strong font-semibold">Industries</Link><span>: </span></>}>
              {[...SECTOR_LINKS, ...HEALTHCARE_LINKS.filter(([slug]) => ["wcag-accessibility-audit", "dpdp-compliance", "hospital-management-system-development"].includes(slug)).map(([, p, nav]) => [p, nav]), ["/cyvion/banks-financial-services", "Banks and finance"]].map(([to, t], i) => (
                <React.Fragment key={to}>{i > 0 && <Sep />}<Link to={to} className="ftr-link">{t}</Link></React.Fragment>
              ))}
            </Row>
          </nav>
          <nav aria-label="Technologies, businesses and agencies">
            <Row label={<><Link to="/services" className="ftr-link ftr-strong font-semibold">Technologies and partners</Link><span>: </span></>}>
              {STACK_AUDIENCE_LINKS.map(([p, nav], i) => (
                <React.Fragment key={p}>{i > 0 && <Sep />}<Link to={p} className="ftr-link">{nav}</Link></React.Fragment>
              ))}
            </Row>
          </nav>
          <nav aria-label="Clients outside India">
            <Row label={<><Link to="/services/offshore-software-development-india" className="ftr-link ftr-strong font-semibold">Outsourcing software development to India</Link><span> for clients in </span></>}>
              {OFFSHORE_LINKS.map(([slug, p, nav], i) => (
                <React.Fragment key={slug}>{i > 0 && <Sep />}<Link to={p} className="ftr-link">{nav}</Link></React.Fragment>
              ))}
              <Sep />
              <a href={COMPANY.socials.upwork} target="_blank" rel="noopener noreferrer" className="ftr-link">Hire us on Upwork</a>
              <span> · WhatsApp </span>
              <a href={`https://wa.me/${COMPANY.whatsappNumber}`} className="ftr-link font-mono text-[12.5px]">{COMPANY.whatsapp}</a>
            </Row>
          </nav>
        </div>

        <div className="ftr-line mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-[12.5px] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="flex gap-5">
            <Link to="/privacy-policy" className="ftr-link">Privacy policy</Link>
            <Link to="/terms-of-service" className="ftr-link">Terms of service</Link>
            <a href="/sitemap.xml" className="ftr-link">Sitemap</a>
          </p>
        </div>
      </div>

      {/* Architectural wordmark across the foot of the page */}
      <div ref={word} className="ftr-word arch-wrap overflow-hidden pb-6" aria-hidden="true">
        <InfovionLogo variant="wordmark" className="w-full" />
      </div>
    </footer>
  );
}
