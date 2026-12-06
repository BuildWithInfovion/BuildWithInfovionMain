// Home page on the light architectural grid. Order: hero, approach statement, the pinned four-step
// process, who we build for, the one dark section (unified platforms), services, solution
// blueprints, products, clients abroad, how we work, public sector, industries, free tools,
// technology, questions and the closing call to action. Every section's text is in the
// prerendered HTML; motion only adds to it (and is skipped for reduced-motion visitors).
import React, { useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import HeroArch from "../../components/arch/HeroArch";
import ProcessPin from "../../components/arch/ProcessPin";
import Segments from "../../components/arch/Segments";
import PlatformFlow from "../../components/arch/PlatformFlow";
import ServicesArch from "../../components/arch/ServicesArch";
import SolutionsShowcase from "../../components/arch/SolutionsShowcase";
import ProductsArch from "../../components/arch/ProductsArch";
import Manifesto from "../../components/home/Manifesto";
import Reach from "../../components/home/Reach";
import { PROCESS, ENGAGEMENT } from "../../Data/process";
import { TECH, COMPANY, wa } from "../../Data/company";
import { ORG_ID, faqSchema } from "../../lib/seo";
import { useLenis, useStagger } from "../../lib/motion";

const FAQ = [
  ["What does Infovion Technologies do?", "Infovion Technologies is a software development company in India, headquartered in Pune, working with clients across the country and abroad. We build custom software, websites and web applications, mobile applications, ERP and CRM systems, SaaS products, dashboards, AI agents, WhatsApp chatbots and business automation for businesses, institutions and government bodies. We also develop products of our own: Infovion School ERP, Infovion JMS for jewellery shops, and Cyvion, a security operations platform in early access."],
  ["What kind of company is Infovion Technologies: a software company, an agency or an IT services firm?", "All three descriptions fit. Infovion Technologies is a Udyam-registered software development and IT services company in India, headquartered in Pune. It works as the app development, web development and AI automation agency for businesses and startups, as a white-label development partner for other agencies, and provides dedicated developers by the hour or month for teams that need extra hands."],
  ["Do you work with clients across India and outside India?", "Yes. Most of our engagements are delivered remotely, with scheduled video reviews, a shared project board and a staging environment the client can access at any time. Our working hours overlap with the Gulf, the United Kingdom and Europe, and we schedule calls for clients in the Americas."],
  ["How is a project priced?", "After an initial consultation we send a written scope and a fixed-price proposal, with payments linked to milestones. As a guide, focused business tools in India typically cost ₹75,000 to 2 lakh and multi-module systems ₹2.5 to 8 lakh. Websites start at about ₹15,000."],
  ["Who owns the source code?", "The client. On final payment the complete source code, database, domain and hosting accounts are transferred to you, and the agreement states this explicitly."],
  ["Do you sign a non-disclosure agreement?", "Yes. We sign a mutual NDA before any business information is shared."],
  ["Do you build AI agents and automation?", "Yes. We build AI agents for customer support and lead qualification, WhatsApp chatbots on the official Business API, invoice and document extraction posted to Tally or an ERP, and workflow automation. Each project starts with a proof of concept on your own data, typically ₹50,000 to ₹1.5 lakh."],
  ["How much does it cost to build an app or software in India?", "An installable progressive web app typically costs ₹60,000 to 2.5 lakh, an Android and iOS first release ₹2 to 6 lakh, a CRM ₹1 to 3 lakh and an ERP ₹3 to 10 lakh. Our free app and software cost calculators give a range for your own scope."],
  ["What support do you provide after launch?", "Every project includes thirty days of support after go-live. After that, clients can choose a monthly or annual maintenance contract covering fixes, updates, backups, monitoring and minor enhancements."],
  ["Can you be the technology partner for a company bidding on a tender?", "Yes. For contractors, suppliers and system integrators bidding on government or private tenders, we prepare the technical proposal, architecture and compliance matrix before the bid, then build, document and maintain the software part to the specification, under an NDA and under your company's name if you prefer. The bidder holds the contract and its eligibility."],
  ["Do you take up government and public sector work?", "Yes. Infovion Technologies is a Udyam-registered MSME. We develop websites aligned with GIGW 3.0 and WCAG 2.1 AA, e-governance portals, MIS dashboards and mobile applications, with data hosted in India."],
];

const COMMITMENTS = [
  ["Fixed-price proposals", "A written scope and price before work begins. Any change in scope is estimated and approved before it is carried out."],
  ["Client-owned code and accounts", "Source code, database, domain and cloud accounts are held in the client's name."],
  ["Fortnightly releases", "Working software on a staging environment every two weeks, reviewed with your team."],
  ["A named point of contact", "One project lead who is reachable by phone, email and WhatsApp throughout the engagement."],
  ["Security as standard", "Role-based access, encrypted connections, audit logs and automated backups in every system we deliver."],
  ["Support after launch", "Thirty days of support included, with maintenance contracts available thereafter."],
];

const INDUSTRIES = [
  ["Small businesses", "/software-development-for-small-business"],
  ["Education", "/school-management-software"],
  ["Jewellery and bullion", "/jewellery-management-software"],
  ["Government and PSUs", "/government"],
  ["Retail and distribution", "/industries#retail"],
  ["Manufacturing", "/manufacturing-software-development"],
  ["Robotics", "/robotics-software-development"],
  ["CSR programmes and NGOs", "/csr-software-development"],
  ["Healthcare", "/healthcare-software-development"],
  ["Banking and financial services", "/cyvion/banks-financial-services"],
  ["Mining and construction materials", "/industries#mining"],
  ["Real estate and services", "/industries#services"],
];

const TOOLS = [
  ["/app-development-cost-calculator", "App development cost calculator", "Platform, screens and features in; a budget range and timeline out."],
  ["/software-development-cost-calculator", "Software development cost calculator", "Website, web app, CRM, ERP or SaaS, by modules, roles and integrations."],
  ["/hire-developers-india-cost-calculator", "Developer cost calculator", "A dedicated developer in India against hiring in the US, UK, UAE or Australia."],
  ["/ai-automation-roi-calculator", "AI automation ROI calculator", "Hours saved, monthly saving and payback period for an automation."],
];

const PUBLIC_SECTOR = [
  ["GIGW 3.0", "Guidelines for Indian Government Websites, aligned", "/government"],
  ["WCAG 2.1 AA", "Accessibility tested with screen readers and keyboard", "/wcag-accessibility-audit"],
  ["CERT-In", "Security practices and incident reporting", "/services/application-security"],
  ["DPDP Act, 2023", "Consent, retention and breach handling built in", "/dpdp-compliance"],
  ["Data in India", "Hosting in Indian cloud regions", "/government"],
  ["Udyam MSE", "UDYAM-MH-26-1125911", "/company-profile"],
];

// The home page itself, with the same description as the meta tag; the headline and summary are
// marked as the parts a voice assistant should read out.
const DESCRIPTION = "Infovion Technologies, Pune: custom software, apps, ERP, AI agents and automation for businesses in India and abroad. Fixed price, code in your name.";
const HOME_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.infovion.in/#webpage",
  url: "https://www.infovion.in/",
  name: "Infovion Technologies: software development company in India",
  description: DESCRIPTION,
  isPartOf: { "@id": "https://www.infovion.in/#website" },
  about: { "@id": ORG_ID },
  inLanguage: "en-IN",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".hero-summary"] },
};

const link = "font-medium text-ink underline decoration-line2 underline-offset-4 transition-colors hover:decoration-ink";

function Head({ index, title, sub, id }) {
  return (
    <div className="arch-grid items-end gap-y-4">
      <div className="col-span-12 lg:col-span-7">
        <p className="idx">{index}</p>
        <h2 id={id} className="display mt-4 text-[2.1rem] leading-[1.05] sm:text-5xl">{title}</h2>
      </div>
      {sub && <p className="col-span-12 max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">{sub}</p>}
    </div>
  );
}

// Six delivery stages, the three ways to engage, and what every client gets in writing
function HowWeWork() {
  return (
    <section id="how-we-work" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <Head index="08 — How we work" title="Cost and timeline agreed before a line is written"
          sub="You review working software at the end of every two-week sprint, on a link you can open at any time." />
        <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {PROCESS.map(([t, b, when], i) => (
            <li key={t} className="bg-paper p-6 sm:p-7">
              <p className="flex items-baseline justify-between gap-3"><span className="idx">{String(i + 1).padStart(2, "0")}</span><span className="font-mono text-[11.5px] text-faint">{when}</span></p>
              <h3 className="mt-5 text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">{t}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{b}</p>
            </li>
          ))}
        </ol>

        <h3 className="idx mt-16">Engagement models</h3>
        <div className="mt-4 grid gap-px border border-line bg-line lg:grid-cols-3" data-stagger>
          {ENGAGEMENT.map(([t, b, pts]) => (
            <div key={t} className="bg-surface p-6 sm:p-7">
              <h4 className="text-[1.1rem] font-semibold tracking-[-0.02em] text-ink">{t}</h4>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{b}</p>
              <ul className="mt-5 border-t border-line text-[14px] text-ink">{pts.map((x) => <li key={x} className="border-b border-line py-2.5">{x}</li>)}</ul>
            </div>
          ))}
        </div>

        <h3 className="idx mt-16">What clients can expect from us</h3>
        <dl className="mt-4 grid gap-x-12 border-t border-line md:grid-cols-2">
          {COMMITMENTS.map(([t, b]) => (
            <div key={t} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
              <dt className="text-[15.5px] font-semibold text-ink">{t}</dt>
              <dd className="text-[14.5px] leading-relaxed text-muted">{b}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[14px]">
          <Link to="/how-we-work" className={link}>How we work, step by step</Link>
          <Link to="/why-infovion" className={link}>How we compare with freelancers, agencies and large IT firms</Link>
        </p>
      </div>
    </section>
  );
}

function Government() {
  return (
    <section id="public-sector" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap arch-grid gap-y-10">
        <div className="col-span-12 lg:col-span-5">
          <p className="idx">09 — Government and public sector</p>
          <h2 className="display mt-4 text-[2rem] leading-[1.08] sm:text-[2.6rem]">Digital services for departments, local bodies and PSUs</h2>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            Websites, citizen service portals, MIS dashboards, mobile applications and annual maintenance contracts, developed to the
            accessibility, security and data residency requirements of public sector work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/government" className="btn-a inline-flex items-center px-5 py-3 text-[14px]">Government capabilities</Link>
            <Link to="/software-partner-for-government-tenders" className="btn-b inline-flex items-center px-5 py-3 text-[14px]">For tender bidders</Link>
          </div>
        </div>
        <ul className="col-span-12 grid self-start border border-line bg-line [gap:1px] sm:grid-cols-2 lg:col-span-7 lg:col-start-6" data-stagger>
          {PUBLIC_SECTOR.map(([code, t, to]) => (
            <li key={code}>
              <Link to={to} className="group flex h-full flex-col justify-between gap-6 bg-surface p-5 transition-colors hover:bg-surface2">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[13px] font-medium text-ink">{code}</span>
                  <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text" aria-hidden="true" />
                </span>
                <span className="text-[14px] leading-snug text-muted">{t}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Sectors() {
  return (
    <section id="industries" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <Head index="10 — Industries" title="Sectors we work in"
          sub="Our engineers spend time with the people who will use the software before design begins. Our products came out of that work with schools, jewellery retailers and security teams." />
        <ul className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map(([t, to], i) => (
            <li key={t} className="border-b border-r border-line">
              <Link to={to} className="group flex items-baseline justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface2">
                <span className="flex items-baseline gap-4"><span className="idx">{String(i + 1).padStart(2, "0")}</span><span className="text-[15px] text-ink">{t}</span></span>
                <ArrowUpRight className="h-3.5 w-3.5 flex-shrink-0 text-faint opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section id="tools" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <Head index="11 — Free tools" title="Work out your budget in two minutes"
          sub="Free calculators built on our own 2026 prices. No sign-up; share the result on WhatsApp or send it to us for an exact quote." />
        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2" data-stagger>
          {TOOLS.map(([to, t, b], i) => (
            <Link key={to} to={to} className="group bg-surface p-6 transition-colors hover:bg-surface2 sm:p-7">
              <span className="flex items-start justify-between gap-4">
                <span><span className="idx">T{i + 1}</span><span className="mt-3 block text-[1.1rem] font-semibold tracking-[-0.02em] text-ink">{t}</span></span>
                <ArrowUpRight className="mt-1 h-4 w-4 flex-shrink-0 text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text" aria-hidden="true" />
              </span>
              <span className="mt-2 block text-[14.5px] leading-relaxed text-muted">{b}</span>
            </Link>
          ))}
        </div>
        <p className="mt-7 text-[14px]"><Link to="/free-tools" className={link}>All free tools, including gold calculators and school certificates</Link></p>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="technology" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <Head index="12 — Technology" title="Technologies we use"
          sub="We work with established, well-supported technologies, so the systems we deliver are straightforward to host, maintain and staff in the years after launch." />
        <dl className="mt-12 border-t border-line">
          {TECH.map(([group, items]) => (
            <div key={group} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:items-baseline">
              <dt className="font-mono text-[12px] text-faint">{group}</dt>
              <dd className="text-[15px] text-ink">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// Questions: native details elements (every answer is in the HTML), with FAQPage markup
function Faq() {
  return (
    <section id="faq" className="arch-sec scroll-mt-24 py-24 sm:py-28" aria-labelledby="faq-heading" data-rv="">
      <Helmet><script type="application/ld+json">{JSON.stringify(faqSchema(FAQ))}</script></Helmet>
      <div className="arch-wrap arch-grid gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <p className="idx">13 — Questions</p>
          <h2 id="faq-heading" className="display mt-4 text-[2rem] leading-[1.08] sm:text-[2.6rem]">Frequently asked questions</h2>
          <p className="mt-5 text-[14px] text-muted">More in <Link to="/questions" className={link}>questions buyers ask</Link>.</p>
        </div>
        <div className="col-span-12 border-t border-line lg:col-span-8">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group border-b border-line [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5">
                <h3 className="flex gap-4 text-left text-[15.5px] font-semibold leading-snug text-ink sm:text-[16.5px]"><span className="idx pt-0.5">{String(i + 1).padStart(2, "0")}</span>{q}</h3>
                <span className="relative mt-1.5 h-3 w-3 flex-shrink-0" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-px w-3 bg-current" />
                  <span className="absolute left-1/2 top-0 h-3 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="pb-6 pl-9 pr-8 text-[15px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="arch-sec py-24 sm:py-32" data-rv="">
      <div className="arch-wrap arch-grid items-end gap-y-8">
        <div className="col-span-12 lg:col-span-8">
          <p className="idx">14 — Start</p>
          <h2 className="display mt-4 text-[2.4rem] leading-[1.02] sm:text-6xl">Discuss your requirements with us</h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">
            Share a brief description of your project. We respond within one business day with questions, an approach and a fixed-price proposal where the scope allows.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link to="/contact" className="btn-a inline-flex items-center justify-center px-6 py-3.5 text-[15px]">Discuss a project</Link>
            <a href={wa("Hello Infovion, I would like to discuss a software project.")} target="_blank" rel="noopener noreferrer" className="btn-b inline-flex items-center justify-center px-6 py-3.5 text-[15px]">WhatsApp</a>
          </div>
          <p className="mt-4 text-[13.5px] text-muted">
            Or call <a href={COMPANY.phoneHref} className={`font-mono ${link}`}>{COMPANY.phone}</a>, 9 am to 10 pm IST, every day
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const root = useRef(null);
  useLenis();
  useStagger(root);
  return (
    <div ref={root}>
      <Helmet>
        <title>Infovion Technologies: Software Development Company in India</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.infovion.in/" />
        <meta property="og:title" content="Infovion Technologies | Software Development Company in India" />
        <meta property="og:description" content="Custom software, web and mobile applications, ERP, SaaS, AI agents and automation for businesses, institutions and government across India and abroad." />
        <meta property="og:url" content="https://www.infovion.in/" />
        <script type="application/ld+json">{JSON.stringify(HOME_PAGE_SCHEMA)}</script>
      </Helmet>
      <HeroArch />
      <Manifesto />
      <ProcessPin />
      <Segments />
      <PlatformFlow />
      <ServicesArch />
      <SolutionsShowcase />
      <ProductsArch />
      <Reach index="07" />
      <HowWeWork />
      <Government />
      <Sectors />
      <Tools />
      <Stack />
      <Faq />
      <Closing />
    </div>
  );
}
