import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Gem, GraduationCap, Phone, ShieldCheck } from "lucide-react";
import { COMPANY, PRODUCTS, jmsTrial } from "../Data/company";
import { SHOWCASE, showcasePath } from "../Data/showcase";
import { PILLARS } from "../Data/pillars";
import { productOf } from "../lib/sections";
import InfovionLogo from "./site/InfovionLogo";

/** A link that may point to another site (the JMS app). */
const Go = ({ to, className, children }) =>
  to.startsWith("http") ? <a href={to} className={className}>{children}</a> : <Link to={to} className={className}>{children}</Link>;

const COMPANY_LINKS = [
  ["/about", "About us", "Who we are and how we work"],
  ["/why-infovion", "Why Infovion", "How we compare, and the proof"],
  ["/how-we-work", "How we work", "Process, engagement models, guarantees"],
  ["/case-studies", "Our work", "Case studies and solution blueprints"],
  ["/questions", "Questions, answered", "AI, automation, costs and choosing a partner"],
  ["/free-tools", "Free tools", "Cost calculators, formats, certificates"],
  ["/company-profile", "Company profile", "Printable, for tenders and vendor registration"],
  ["/blog", "Blog and guides", "Practical articles and how-tos"],
  ["/contact", "Contact", "Get a free quote"],
];

const SOLUTION_LINKS = [
  ...SHOWCASE.map((p) => [showcasePath(p), p.short, p.industry]),
];
const PLATFORM_LINKS = [
  ["/unified-business-platform", "Unified platforms", "Scattered tools into one AI-integrated platform"],
  ["/ai-process-automation", "AI process automation", "For founders and agencies, in India and abroad"],
  ["/practice-management-software-for-accounting-firms", "Accounting and CA firms", "Practice management with an AI layer"],
];

const INDUSTRY_LINKS = [
  ["/manufacturing-software-development", "Manufacturing"],
  ["/healthcare-software-development", "Healthcare"],
  ["/government", "Government and PSUs"],
  ["/software-partner-for-government-tenders", "Tender bidders and SIs"],
  ["/school-management-software", "Education"],
  ["/jewellery-management-software", "Jewellery and bullion"],
  ["/cyvion/banks-financial-services", "Banks and financial services"],
  ["/robotics-software-development", "Robotics"],
  ["/csr-software-development", "CSR programmes and NGOs"],
  ["/industries", "All industries"],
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

const MENUS = [
  ["services", "Services"],
  ["products", "Products"],
  ["solutions", "Solutions"],
  ["industries", "Industries"],
  ["company", "Company"],
];

const ease = [0.215, 0.61, 0.355, 1];

// The outer box holds the position (Motion owns the inner box's transform); its top padding
// bridges the gap under the trigger so the pointer can travel into the menu.
function Panel({ id, open, children, className = "" }) {
  return (
    <div className={`absolute top-full z-50 pt-2 ${className}`} style={{ pointerEvents: open ? "auto" : "none" }}>
      <AnimatePresence>
        {open && (
          <Motion.div
            id={`menu-${id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease }}
            className="hdr-menu p-2"
          >
            {children}
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const Item = ({ to, title, line, index }) => (
  <Link to={to} className="hdr-menu-item group grid grid-cols-[1.75rem_1fr] gap-x-2 px-3 py-2.5">
    <span className="idx pt-[3px]" aria-hidden="true">{index}</span>
    <span>
      <span className="block text-[14px] font-medium leading-snug">{title}</span>
      {line && <span className="mt-0.5 line-clamp-1 block text-[12.5px] leading-snug opacity-70">{line}</span>}
    </span>
  </Link>
);

export default function Navbar({ theme = "light" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [scroll, setScroll] = useState({ solid: false, compact: false });
  const [mobileSection, setMobileSection] = useState(null);
  const location = useLocation();
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  const section = productOf(location.pathname);
  const sub = section ? SUBNAV[section] : null;
  const cta = sub ? sub.cta : ["/contact", "Discuss a project"];
  const home = location.pathname === "/";

  // Solid once the page moves; tighter once the visitor is past the hero (home) or the title
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const past = home ? window.innerHeight * 0.55 : 120;
      setScroll((s) => (s.solid === y > 8 && s.compact === y > past ? s : { solid: y > 8, compact: y > past }));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [home]);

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

  const hoverOpen = (m) => { clearTimeout(closeTimer.current); setMenu(m); };
  const hoverClose = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMenu(null), 160); };

  const trigger = (m, label) => (
    <button
      type="button"
      aria-expanded={menu === m}
      aria-controls={`menu-${m}`}
      onClick={() => setMenu(menu === m ? null : m)}
      className="hdr-link relative inline-flex items-center gap-1 px-3 py-2 text-[14px] font-medium"
    >
      {label}
      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${menu === m ? "rotate-180" : ""}`} strokeWidth={1.75} aria-hidden="true" />
      {menu === m && <Motion.span layoutId="hdr-underline" transition={{ duration: 0.25, ease }} className="absolute inset-x-3 -bottom-px h-px bg-current" aria-hidden="true" />}
    </button>
  );

  return (
    <>
      <header
        ref={navRef}
        className="hdr fixed left-0 right-0 top-0 z-50 print:hidden"
        data-theme={theme}
        data-solid={scroll.solid || menu || isOpen ? "" : undefined}
        data-compact={scroll.compact ? "" : undefined}
      >
        <div className="hdr-bar">
          <div className="arch-wrap">
            <div className="hdr-row flex items-center justify-between gap-4">
              <Link to="/" className="logo-link -ml-1 flex flex-shrink-0 items-center rounded-[4px] p-1" aria-label="Infovion Technologies — Home">
                <InfovionLogo variant="lockup" animate className="hdr-logo" />
              </Link>

              <nav aria-label="Main" className="hidden items-center lg:flex">
                <div className="relative" onMouseEnter={() => hoverOpen("services")} onMouseLeave={hoverClose}>
                  {trigger("services", "Services")}
                  <Panel id="services" open={menu === "services"} className="left-1/2 w-[920px] -translate-x-[38%]">
                    <div className="grid grid-cols-4 gap-px bg-[#E2E8F0]" style={theme === "dark" ? { background: "rgba(255,255,255,.08)" } : undefined}>
                      {PILLARS.map((p, pi) => (
                        <div key={p.key} className={theme === "dark" ? "bg-[#070a12] p-2" : "bg-[#fff] p-2"}>
                          <p className="px-3 pb-2 pt-2">
                            <span className="idx">{String(pi + 1).padStart(2, "0")} / 04</span>
                            <span className="mt-2 block text-[13px] font-semibold">{p.name}</span>
                          </p>
                          {p.items.slice(0, 6).map(([to, t]) => (
                            <Link key={to} to={to} className="hdr-menu-item block px-3 py-1.5 text-[13.5px] leading-snug opacity-85 hover:opacity-100">{t}</Link>
                          ))}
                          {p.items.length > 6 && (
                            <Link to="/services" className="hdr-menu-item block px-3 py-1.5 text-[13px] text-[#0B66B8]">{p.items.length - 6} more</Link>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between px-3 pb-1 pt-3">
                      <span className="idx">18 services · 4 pillars</span>
                      <Link to="/services" className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0B66B8] hover:underline">All services <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                    </div>
                  </Panel>
                </div>

                <div className="relative" onMouseEnter={() => hoverOpen("products")} onMouseLeave={hoverClose}>
                  {trigger("products", "Products")}
                  <Panel id="products" open={menu === "products"} className="left-1/2 w-[440px] -translate-x-1/2">
                    {PRODUCTS.map((p, i) => (
                      <Item key={p.slug} to={p.to} index={String(i + 1).padStart(2, "0")} title={p.name} line={`${p.short} · ${p.status}`} />
                    ))}
                    <div className="mt-1 border-t border-[#E2E8F0] px-3 pb-1 pt-2.5" style={theme === "dark" ? { borderColor: "rgba(255,255,255,.08)" } : undefined}>
                      <Link to="/products" className="text-[13px] font-medium text-[#0B66B8] hover:underline">All products</Link>
                    </div>
                  </Panel>
                </div>

                <div className="relative" onMouseEnter={() => hoverOpen("solutions")} onMouseLeave={hoverClose}>
                  {trigger("solutions", "Solutions")}
                  <Panel id="solutions" open={menu === "solutions"} className="left-1/2 w-[640px] -translate-x-1/2">
                    <div className="grid grid-cols-2 gap-x-2">
                      <div>
                        <p className="idx px-3 pb-1 pt-2">Blueprints</p>
                        {SOLUTION_LINKS.map(([to, t, l], i) => <Item key={to} to={to} index={String(i + 1).padStart(2, "0")} title={t} line={l} />)}
                      </div>
                      <div>
                        <p className="idx px-3 pb-1 pt-2">Platforms</p>
                        {PLATFORM_LINKS.map(([to, t, l], i) => <Item key={to} to={to} index={String.fromCharCode(65 + i)} title={t} line={l} />)}
                        <div className="px-3 pt-3">
                          <Link to="/case-studies#blueprints" className="text-[13px] font-medium text-[#0B66B8] hover:underline">Case studies and blueprints</Link>
                        </div>
                      </div>
                    </div>
                  </Panel>
                </div>

                <div className="relative" onMouseEnter={() => hoverOpen("industries")} onMouseLeave={hoverClose}>
                  {trigger("industries", "Industries")}
                  <Panel id="industries" open={menu === "industries"} className="left-1/2 w-[300px] -translate-x-1/2">
                    {INDUSTRY_LINKS.map(([to, t]) => (
                      <Link key={to} to={to} className={`hdr-menu-item block px-3 py-2 text-[14px] ${to === "/industries" ? "text-[#0B66B8]" : ""}`}>{t}</Link>
                    ))}
                  </Panel>
                </div>

                <div className="relative" onMouseEnter={() => hoverOpen("company")} onMouseLeave={hoverClose}>
                  {trigger("company", "Company")}
                  <Panel id="company" open={menu === "company"} className="right-0 w-[360px]">
                    {COMPANY_LINKS.map(([to, t, d]) => (
                      <Link key={to} to={to} className="hdr-menu-item block px-3 py-2">
                        <span className="block text-[14px] font-medium">{t}</span>
                        <span className="block text-[12.5px] opacity-70">{d}</span>
                      </Link>
                    ))}
                  </Panel>
                </div>
              </nav>

              <div className="flex items-center gap-2">
                <a href={COMPANY.phoneHref} aria-label={`Call Infovion on ${COMPANY.phone}`}
                  className="hdr-quick hidden items-center gap-2 whitespace-nowrap px-3 py-2 font-mono text-[12.5px] xl:inline-flex">
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />{COMPANY.phone}
                </a>
                <Go to={cta[0]} className="hdr-cta hidden items-center gap-2 px-4 py-2.5 text-[14px] font-medium sm:inline-flex">
                  {cta[1]}
                </Go>
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="relative z-50 -mr-2 p-2.5 lg:hidden"
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isOpen}
                  aria-controls="mobile-menu"
                >
                  <span className="flex w-6 flex-col gap-[6px]" aria-hidden="true">
                    <span className={`block h-[1.5px] w-full bg-current transition-transform duration-200 ${isOpen ? "translate-y-[7.5px] rotate-45" : ""}`} />
                    <span className={`block h-[1.5px] w-full bg-current transition-opacity duration-200 ${isOpen ? "opacity-0" : ""}`} />
                    <span className={`block h-[1.5px] w-full bg-current transition-transform duration-200 ${isOpen ? "-translate-y-[7.5px] -rotate-45" : ""}`} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {sub && (
          <div className="hdr-sub">
            <div className="arch-wrap flex h-10 items-center gap-4">
              <Link to={sub.home} aria-label={sub.name} className="flex flex-shrink-0 items-center gap-2 text-[12.5px] font-semibold">
                <sub.icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> <span className="hidden sm:inline">{sub.name}</span>
              </Link>
              <nav aria-label={`${sub.name} pages`} className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto">
                {sub.links.map(([to, label]) => (
                  <NavLink key={to} to={to} end className={({ isActive }) => `hdr-link whitespace-nowrap px-2.5 py-1 text-[12.5px] font-medium ${isActive ? "active underline decoration-[#0B66B8] decoration-2 underline-offset-[11px]" : ""}`}>{label}</NavLink>
                ))}
              </nav>
              <Go to={sub.cta[0]} className="hidden flex-shrink-0 text-[12.5px] font-semibold text-[#0B66B8] hover:underline md:inline">{sub.cta[1]}</Go>
            </div>
          </div>
        )}
      </header>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease }}
            className={`fixed inset-0 z-40 overflow-y-auto lg:hidden ${theme === "dark" ? "bg-[#070b14] text-[#F4F6F8]" : "bg-[#FAF9F6] text-[#0F172A]"}`}
          >
            <nav aria-label="Mobile" className="arch-wrap pb-16 pt-24">
              {MENUS.map(([m, label], i) => (
                <div key={m} className={`border-b ${theme === "dark" ? "border-[rgba(255,255,255,.08)]" : "border-[#E2E8F0]"}`}>
                  <button type="button" onClick={() => setMobileSection(mobileSection === m ? null : m)} aria-expanded={mobileSection === m}
                    className="flex w-full items-baseline gap-4 py-4 text-left">
                    <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-[22px] font-semibold tracking-[-0.02em]">{label}</span>
                    <ChevronDown className={`h-5 w-5 self-center transition-transform ${mobileSection === m ? "rotate-180" : ""}`} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  {mobileSection === m && (
                    <div className="space-y-0.5 pb-4 pl-8">
                      {m === "services" && PILLARS.map((p) => (
                        <div key={p.key} className="pb-3">
                          <p className="idx py-2">{p.name}</p>
                          {p.items.map(([to, t]) => <Link key={to} to={to} className="block py-2 text-[15px] opacity-85">{t}</Link>)}
                        </div>
                      ))}
                      {m === "products" && [...PRODUCTS.map((p) => [p.to, `${p.name}: ${p.short}`]), ["/products", "All products"]].map(([to, t]) => (
                        <Link key={to} to={to} className="block py-2 text-[15px] opacity-85">{t}</Link>
                      ))}
                      {m === "solutions" && [...SOLUTION_LINKS, ...PLATFORM_LINKS].map(([to, t]) => (
                        <Link key={to} to={to} className="block py-2 text-[15px] opacity-85">{t}</Link>
                      ))}
                      {m === "industries" && INDUSTRY_LINKS.map(([to, t]) => (
                        <Link key={to} to={to} className="block py-2 text-[15px] opacity-85">{t}</Link>
                      ))}
                      {m === "company" && COMPANY_LINKS.map(([to, t]) => (
                        <Link key={to} to={to} className="block py-2 text-[15px] opacity-85">{t}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-8 flex flex-col gap-3">
                <Go to={cta[0]} className="hdr-cta inline-flex items-center justify-center px-6 py-4 text-base font-medium">{cta[1]}</Go>
                <a href={COMPANY.phoneHref} className="hdr-quick inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-sm">
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> {COMPANY.phone}
                </a>
              </div>
            </nav>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
