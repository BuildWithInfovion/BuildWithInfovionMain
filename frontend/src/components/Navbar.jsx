import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { HeartPulse, ArrowRight, ChevronDown, FileSignature, Gem, GraduationCap, Landmark, Layers, Phone, ShieldCheck } from "lucide-react";
import { SERVICE_LINKS as SERVICES } from "../Data/siteIndex";
import { COMPANY, PRODUCTS, jmsTrial } from "../Data/company";
import { productOf } from "../lib/sections";
import { Icon } from "./site/Ui";
import HeaderLogo from "./site/HeaderLogo";


/** A link that may point to another site (the JMS app). */
const Go = ({ to, className, children }) =>
  to.startsWith("http") ? <a href={to} className={className}>{children}</a> : <Link to={to} className={className}>{children}</Link>;

// Pages that still have a light top: the bar must be solid there
const LIGHT_PAGES = ["/privacy-policy", "/terms-of-service"];

const COMPANY_LINKS = [
  ["/about", "About us", "Who we are and how we work"],
  ["/why-infovion", "Why Infovion", "How we compare, and the proof"],
  ["/questions", "Questions, answered", "AI, automation, costs and choosing a partner"],
  ["/how-we-work", "How we work", "Process, engagement models, guarantees"],
  ["/case-studies", "Our work", "Case studies and solution blueprints"],
  ["/free-tools", "Free tools", "Cost calculators, formats, certificates"],
  ["/government", "Government", "E-governance & public sector"],
  ["/company-profile", "Company profile", "Printable, for tenders & vendors"],
  ["/blog", "Blog & guides", "Practical articles and how-tos"],
  ["/contact", "Contact", "Get a free quote"],
];

// Second bar shown inside each product's pages
const SUBNAV = {
  school: {
    name: "Infovion School ERP", icon: GraduationCap, home: "/school-management-software",
    links: [["/school-management-software", "Overview"], ["/school-management-software/features", "Features"], ["/school-management-software/portals", "Portals"], ["/school-management-software/pricing", "Pricing"], ["/free-tools", "Free tools"], ["/videos", "Videos"]],
    cta: ["/free-trial", "Free trial"],
  },
  jms: {
    name: "Infovion JMS", icon: Gem, home: "/jewellery-management-software",
    links: [["/jewellery-management-software", "Overview"], ["/infovion-jms-features", "All features"], ["/jewellery-billing-software", "Billing & GST"], ["/jewellery-barcode-software", "Barcode tags"], ["/girvi-software", "Girvi"], ["/gold-scheme-software", "Gold schemes"], ["/karigar-management-software", "Orders & karigar"], ["/jewellery-software-in-indian-languages", "Languages"], ["/jewellery-software-uae", "UAE & Gulf"], ["/jewellery-bill-formats", "Free tools"], ["/case-studies/jewellery-management-system", "Case study"]],
    cta: [jmsTrial()[0], "Free demo"],
  },
  cyvion: {
    name: "Cyvion", icon: ShieldCheck, home: "/cyvion",
    links: [["/cyvion", "Overview"], ["/cyvion/ai-soc-analyst", "AI SOC analyst"], ["/cyvion/exposure-management", "Exposure management"], ["/cyvion/banks-financial-services", "Banks and finance"]],
    cta: ["/contact?interest=cyvion", "Request a demo"],
  },
};

const MENUS = ["services", "products", "company"];

function Dropdown({ id, open, children, className = "" }) {
  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          id={`menu-${id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.18 }}
          className={`absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-xl border border-white/10 bg-[#04070f]/[0.98] p-5 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.8)] ${className}`}
        >
          {children}
        </Motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const location = useLocation();
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  const section = productOf(location.pathname);
  const sub = section ? SUBNAV[section] : null;
  const cta = sub ? sub.cta : ["/contact", "Contact us"];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => { setIsOpen(false); setMenu(null); }, [location.pathname]);

  // Close menus on Escape or a click outside
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { setMenu(null); setIsOpen(false); } };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setMenu(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, []);

  const onLight = LIGHT_PAGES.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`));
  const solid = isScrolled || onLight || !!menu;

  const hoverOpen = (m) => { clearTimeout(closeTimer.current); setMenu(m); };
  const hoverClose = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMenu(null), 160); };

  const trigger = (m, label) => (
    <button
      type="button"
      aria-expanded={menu === m}
      aria-controls={`menu-${m}`}
      onClick={() => setMenu(menu === m ? null : m)}
      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${menu === m ? "text-white" : "text-gray-300/90 hover:text-white"}`}
    >
      {label}
      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${menu === m ? "rotate-180" : ""}`} aria-hidden="true" />
    </button>
  );

  const navLink = (to, label) => (
    <NavLink to={to} className={({ isActive }) => `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${isActive ? "text-brand-accent" : "text-gray-300/90 hover:text-white"}`}>
      {label}
    </NavLink>
  );

  return (
    <>
      <header
        ref={navRef}
        className="fixed left-0 right-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 print:hidden"
        style={{
          backgroundColor: onLight || menu ? "rgba(2,4,9,0.98)" : isScrolled ? "rgba(3,5,10,0.985)" : "rgba(2,4,9,0)",
          borderBottom: solid ? "1px solid rgba(148,163,184,0.14)" : "1px solid transparent",
          boxShadow: solid ? "0 4px 32px rgba(0,0,0,0.28)" : "none",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex h-[72px] items-center justify-between gap-4">
            {/* Official logo artwork (mark + wordmark), see public/brand */}
            <Link to="/" className="flex flex-shrink-0 items-center" aria-label="Infovion Technologies, home">
              <HeaderLogo />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
              <div className="relative" onMouseEnter={() => hoverOpen("services")} onMouseLeave={hoverClose}>
                {trigger("services", "Services")}
                <Dropdown id="services" open={menu === "services"} className="w-[760px]">
                  <div className="grid grid-cols-2 gap-1">
                    {SERVICES.map((s) => (
                      <Link key={s.slug} to={`/services/${s.slug}`} className="group flex gap-3 rounded-lg p-3 transition-colors hover:bg-white/[0.05] focus-visible:bg-white/[0.05]">
                        <Icon name={s.icon} className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-300" />
                        <span>
                          <span className="block text-sm font-semibold text-white group-hover:text-sky-200">{s.name}</span>
                          <span className="mt-0.5 line-clamp-1 block text-xs text-slate-400">{s.card}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      <Link to="/ai-process-automation" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-200 hover:text-teal-100"><Layers className="h-4 w-4" /> AI process automation</Link>
                      <Link to="/unified-business-platform" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-200 hover:text-teal-100">Unified platforms</Link>
                      <Link to="/government" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 hover:text-amber-100"><Landmark className="h-4 w-4" /> Government & e-governance</Link>
                      <Link to="/healthcare-software-development" className="inline-flex items-center gap-2 text-sm font-semibold text-rose-200 hover:text-rose-100"><HeartPulse className="h-4 w-4" /> Healthcare</Link>
                      <Link to="/software-partner-for-government-tenders" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-200 hover:text-sky-100"><FileSignature className="h-4 w-4" /> Tender partners</Link>
                      <Link to="/private-software-development" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-200 hover:text-violet-100"><Gem className="h-4 w-4" /> Private clients</Link>
                    </span>
                    <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-teal-200">All services <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </Dropdown>
              </div>

              <div className="relative" onMouseEnter={() => hoverOpen("products")} onMouseLeave={hoverClose}>
                {trigger("products", "Products")}
                <Dropdown id="products" open={menu === "products"} className="w-[480px]">
                  <div className="space-y-1">
                    {PRODUCTS.map((p) => {
                      const I = { school: GraduationCap, jms: Gem, cyvion: ShieldCheck }[p.slug] ?? Gem;
                      return (
                        <Link key={p.slug} to={p.to} className="group flex gap-4 rounded-lg p-3.5 transition-colors hover:bg-white/[0.05]">
                          <I className="mt-0.5 h-6 w-6 flex-shrink-0 text-sky-300" strokeWidth={1.6} />
                          <span>
                            <span className="block font-semibold text-white group-hover:text-teal-200">{p.name}</span>
                            <span className="block text-xs uppercase tracking-[0.14em] text-slate-400">{p.short}</span>
                            <span className="mt-1 block text-xs leading-relaxed text-slate-400">{p.status}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-3 border-t border-white/[0.07] pt-3">
                    <Link to="/products" className="inline-flex items-center gap-1.5 px-3 text-sm font-semibold text-teal-300 hover:text-teal-200">All products <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </Dropdown>
              </div>

              {navLink("/industries", "Industries")}
              {navLink("/case-studies", "Work")}

              <div className="relative" onMouseEnter={() => hoverOpen("company")} onMouseLeave={hoverClose}>
                {trigger("company", "Company")}
                <Dropdown id="company" open={menu === "company"} className="w-[340px]">
                  {COMPANY_LINKS.map(([to, t, d]) => (
                    <Link key={to} to={to} className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-white/[0.05]">
                      <span className="block text-sm font-semibold text-white">{t}</span>
                      <span className="block text-xs text-slate-400">{d}</span>
                    </Link>
                  ))}
                </Dropdown>
              </div>
            </nav>

            <div className="flex items-center gap-2">
              <a href={COMPANY.phoneHref} aria-label={`Call Infovion on ${COMPANY.phone}`}
                className="hidden items-center gap-2 whitespace-nowrap px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white xl:inline-flex">
                <Phone className="h-4 w-4 text-teal-300" aria-hidden="true" />{COMPANY.phone}
              </a>
              <Go to={cta[0]} className="btn-primary hidden items-center gap-2 px-5 py-2.5 text-sm font-semibold sm:inline-flex">
                {cta[1]}
              </Go>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="relative z-50 rounded-lg p-2.5 transition-colors hover:bg-white/10 lg:hidden"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
              >
                <span className="flex w-6 flex-col gap-[5px]" aria-hidden="true">
                  <span className={`block h-[2px] w-full rounded-full bg-white transition-transform duration-200 ${isOpen ? "translate-y-[7px] rotate-45" : ""}`} />
                  <span className={`block h-[2px] w-full rounded-full bg-white transition-opacity duration-200 ${isOpen ? "opacity-0" : ""}`} />
                  <span className={`block h-[2px] w-full rounded-full bg-white transition-transform duration-200 ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
                </span>
              </button>
            </div>
          </div>
        </div>

        {sub && (
          <div className="border-t border-white/[0.06] bg-[#05070d]/70">
            <div className="mx-auto flex h-10 max-w-7xl items-center gap-4 px-5 sm:px-6">
              <Link to={sub.home} aria-label={sub.name} className="flex flex-shrink-0 items-center gap-2 text-xs font-semibold text-white">
                <sub.icon className="h-4 w-4 text-teal-300" aria-hidden="true" /> <span className="hidden sm:inline">{sub.name}</span>
              </Link>
              <nav aria-label={`${sub.name} pages`} className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto">
                {sub.links.map(([to, label]) => (
                  <NavLink key={to} to={to} end className={({ isActive }) => `whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition-colors ${isActive ? "bg-teal-400/10 text-teal-200" : "text-slate-300 hover:text-white"}`}>{label}</NavLink>
                ))}
              </nav>
              <Go to={sub.cta[0]} className="hidden flex-shrink-0 text-xs font-semibold text-teal-300 hover:text-teal-200 md:inline">{sub.cta[1]}</Go>
            </div>
          </div>
        )}
      </header>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            id="mobile-menu"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#070b14] lg:hidden"
          >
            <nav aria-label="Mobile" className="px-5 pb-16 pt-24">
              {MENUS.map((m) => (
                <div key={m} className="border-b border-white/[0.07]">
                  <button type="button" onClick={() => setMobileSection(mobileSection === m ? null : m)} aria-expanded={mobileSection === m}
                    className="flex w-full items-center justify-between py-4 text-left font-display text-xl font-extrabold capitalize text-white">
                    {m}
                    <ChevronDown className={`h-5 w-5 text-teal-300 transition-transform ${mobileSection === m ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {mobileSection === m && (
                    <div className="space-y-1 pb-4">
                      {m === "services" && [["/ai-process-automation", "AI process automation for founders and agencies"], ["/unified-business-platform", "Unified platforms with AI orchestration"], ...SERVICES.map((s) => [`/services/${s.slug}`, s.name]), ["/practice-management-software-for-accounting-firms", "Accounting and CA firms: practice platforms"], ["/healthcare-software-development", "Healthcare: hospitals and pharma"], ["/government", "Government & e-governance"], ["/software-partner-for-government-tenders", "Tender partners: government and private tenders"], ["/private-software-development", "Private clients: personal and family office software"], ["/services", "All services →"]].map(([to, t]) => (
                        <Link key={to} to={to} className="block rounded-xl px-3 py-2.5 text-[15px] text-slate-200 active:bg-white/10">{t}</Link>
                      ))}
                      {m === "products" && [...PRODUCTS.map((p) => [p.to, `${p.name}: ${p.short}`]), ["/products", "All products"]].map(([to, t]) => (
                        <Link key={to} to={to} className="block rounded-xl px-3 py-2.5 text-[15px] text-slate-200 active:bg-white/10">{t}</Link>
                      ))}
                      {m === "company" && COMPANY_LINKS.map(([to, t]) => (
                        <Link key={to} to={to} className="block rounded-xl px-3 py-2.5 text-[15px] text-slate-200 active:bg-white/10">{t}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {[["/industries", "Industries"], ["/case-studies", "Work"]].map(([to, t]) => (
                <Link key={to} to={to} className="block border-b border-white/[0.07] py-4 font-display text-xl font-extrabold text-white">{t}</Link>
              ))}
              <div className="mt-8 flex flex-col gap-3">
                <Go to={cta[0]} className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold">
                  {cta[1]}
                </Go>
                <a href={COMPANY.phoneHref} className="text-center text-sm font-semibold text-slate-300">Call {COMPANY.phone}</a>
              </div>
            </nav>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
