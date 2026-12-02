// Why choose Infovion: an honest comparison with the other ways to get software built, the proof a
// visitor can check for themselves, and when another option is the better choice. Claims here are
// limited to what is true and checkable: published prices, products in use, code ownership terms,
// Udyam registration. No certifications are claimed, and the page says so.
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { GhostButton, GlowButton } from "../../components/fx/Fx";
import { AnswerBox, CtaBand, FaqList, PageHero, Section } from "../../components/site/Ui";
import { COMPANY, SITE } from "../../Data/company";
import { ORG_ID } from "../../lib/seo";

const COLS = ["Freelancer", "Typical agency", "Large IT firm", "Infovion"];
const ROWS = [
  ["Price", "Hourly, often open-ended", "Fixed, with agency overheads built in", "High day rates and long contracts", "A written fixed price for each phase; price ranges published on this site"],
  ["Who you talk to", "The developer", "An account manager", "Several layers of managers", "The senior people who design and build it, directly"],
  ["Range of skills", "Usually one", "Websites and design", "Everything", "Web, mobile, ERP, AI process automation, AI agents, unified platforms and security in one team"],
  ["Continuity", "Depends on one person", "Staff rotate between clients", "Large bench, frequent changes", "The same small team throughout, with documentation another team could take over"],
  ["Ownership", "Varies; code may sit on their machine", "Sometimes kept by the agency", "Set by the contract", "Code in your repository from week one; database and cloud accounts in your name"],
  ["How you see progress", "When it is finished", "At milestones", "Status reports", "Working software on a link every two weeks"],
  ["Products of its own", "Rarely", "Rarely", "Many", "Infovion School ERP, Infovion JMS and Cyvion, built and run by the same team"],
  ["Hours", "Varies", "Office hours", "Office hours, by region", "9 am to 10 pm IST, seven days a week"],
  ["Certifications and scale", "None", "Varies", "ISO 27001, SOC 2, hundreds of staff", "None yet; a small Udyam-registered MSME team. Choose a large firm if you need these"],
];

const PROOF = [
  ["Prices are published", "Most firms say \"contact us for a quote\". Our price ranges are on every service page, and free calculators estimate app, software and developer costs with no sign-up.", "/app-development-cost-calculator", "App cost calculator"],
  ["Products you can try", "We build and run our own software. Infovion School ERP opens a free trial with sample data in two minutes; Infovion JMS runs jewellery shops in ten Indian languages.", "/free-trial", "School ERP free trial"],
  ["Work you can read about", "Case studies explain what we built, how and why, including the platforms behind our own products.", "/case-studies", "Case studies"],
  ["A registered company", `Infovion Technologies is a Udyam-registered MSME (${COMPANY.udyam}) with a printable company profile for vendor registration and tenders.`, "/company-profile", "Company profile"],
  ["This website itself", "Every page is prerendered, fast on mobile and readable by search engines and AI assistants. Google Lighthouse rated the home page 95 for performance and 100 for SEO on a mobile test on 30 November 2026.", "/case-studies/infovion-website", "How we built it"],
];

const NOT_US = [
  "You need dozens of developers on one project at once",
  "Your buyers require ISO 27001, SOC 2 or a similar certification from the vendor",
  "An off-the-shelf product already does almost everything you need; buying it will be cheaper",
  "You want the lowest hourly rate available, whatever the process around it",
];

const FAQ = [
  ["Why choose Infovion Technologies over a freelancer?", "You get a team instead of one person: design, development, AI and security skills together, a written fixed price for each phase, working software every two weeks, documentation, and support after launch. If one person is unavailable, the work continues. The code and accounts are yours from the first week."],
  ["How does Infovion compare with a large IT company?", "Infovion is a small senior team: you talk directly to the people building your software, decisions are quick and prices suit startups and small and mid-size businesses. Large IT firms suit projects that need dozens of developers at once or vendor certifications such as ISO 27001 or SOC 2, which Infovion does not hold."],
  ["Is Infovion Technologies a genuine registered company?", `Yes. Infovion Technologies is a Udyam-registered MSME (${COMPANY.udyam}) headquartered in Pune, India, with the website www.infovion.in. It is a separate business from similarly named firms such as Infysion Technologies and InfoVision Labs.`],
  ["What does Infovion build?", "Custom software, websites and web apps, mobile apps, ERP and CRM, SaaS products, dashboards, AI agents and automation, unified business platforms with an AI orchestration layer, and e-governance systems, for clients across India and abroad. It also makes Infovion School ERP, Infovion JMS and Cyvion."],
  ["Who owns the software Infovion builds?", "The client does. The contract assigns the intellectual property to the client on payment, the code sits in the client's repository from the first week, and the database, domain and cloud accounts are in the client's name."],
  ["How do I start?", `Send a short note through the contact page, WhatsApp ${COMPANY.whatsapp} or call ${COMPANY.phone}. You get questions and a written scope with a fixed price, usually within two business days, for a small first phase you can judge before committing more.`],
];

export default function WhyInfovion() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE}/why-infovion#webpage`,
    url: `${SITE}/why-infovion`,
    name: "Why choose Infovion Technologies",
    about: { "@id": ORG_ID },
    description: "How Infovion Technologies compares with freelancers, agencies and large IT firms on price, ownership, continuity and delivery, the proof you can check, and when another option is better.",
  };
  return (
    <>
      <Helmet>
        <title>Why Choose Infovion: How We Compare With Agencies | Infovion</title>
        <meta name="description" content="How Infovion compares with freelancers, agencies and large IT firms on price, ownership, continuity and delivery, the proof you can check, and when to choose others." />
        <link rel="canonical" href={`${SITE}/why-infovion`} />
        <meta property="og:title" content="Why choose Infovion Technologies" />
        <meta property="og:url" content={`${SITE}/why-infovion`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <PageHero trail={[["Why Infovion", "/why-infovion"]]} kicker="Why Infovion" title="Why clients choose Infovion, and when they should not"
        sub="Four ways to get software built, compared honestly on the things that decide whether a project succeeds: price, who you talk to, ownership, continuity and what you can check before you sign.">
        <GlowButton to="/contact">Talk to us <ArrowRight className="h-4 w-4" /></GlowButton>
        <GhostButton href={`https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Infovion, I would like to discuss a software project.")}`}><MessageCircle className="h-4 w-4" /> WhatsApp</GhostButton>
      </PageHero>

      <section className="pb-6">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <AnswerBox q="Why choose Infovion Technologies?">
            Infovion Technologies is a software development company in India where the senior people who design and build your software are the people you talk to. Every phase has a written fixed price, working software arrives every two weeks, and the code, database and cloud accounts are in your name from the first week. Price ranges are published on the site, and the same team builds and runs its own products, Infovion School ERP, Infovion JMS and Cyvion. It is a small Udyam-registered MSME without ISO or SOC 2 certification, which suits startups, small and mid-size businesses and firms abroad better than projects needing dozens of developers.
          </AnswerBox>
        </div>
      </section>

      <section data-rv="" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="heading-sheen font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white sm:text-[2.6rem]">How the options compare</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">Generalisations, not rules: good freelancers and agencies exist. The rows are what to ask any of them.</p>
          <div className="mt-10 rounded-2xl border border-white/10 md:overflow-x-auto">
            {/* One table. Below md each row stacks: the question, then the four answers, each labelled. */}
            <table className="w-full border-collapse text-left text-[14px] md:min-w-[860px]">
              <thead className="hidden md:table-header-group">
                <tr>
                  <th scope="col" className="sticky left-0 z-10 w-44 bg-[#05070d] p-4"><span className="sr-only">Question</span></th>
                  {COLS.map((c) => (
                    <th key={c} scope="col" className={`p-4 font-display text-[15px] font-semibold ${c === "Infovion" ? "bg-teal-300/[0.08] text-teal-200" : "text-white"}`}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([q, ...cells]) => (
                  <tr key={q} className="block border-t border-white/10 py-3 align-top first:border-t-0 md:table-row md:py-0 md:first:border-t">
                    <th scope="row" className="block px-4 pb-1 pt-2 font-display text-[16px] font-semibold text-white md:sticky md:left-0 md:z-10 md:table-cell md:bg-[#05070d] md:p-4 md:text-[15px]">{q}</th>
                    {cells.map((c, i) => (
                      <td key={i} data-label={COLS[i]}
                        className={`block px-4 py-1.5 leading-relaxed before:mr-2 before:font-mono before:text-[11px] before:uppercase before:tracking-wider before:content-[attr(data-label)] md:table-cell md:p-4 md:before:content-none ${i === 3 ? "mx-2 rounded-lg bg-teal-300/[0.07] py-2.5 text-white before:text-teal-300 md:mx-0 md:rounded-none md:bg-teal-300/[0.06]" : "text-slate-400 before:text-slate-400"}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Section title="Proof you can check before you call">
        <div className="mt-10 border-t border-white/10">
          {PROOF.map(([t, b, to, link], i) => (
            <Link key={t} to={to} className="group grid gap-2 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.02] sm:grid-cols-[3rem_16rem_1fr_auto] sm:gap-6">
              <span className="font-mono text-sm text-slate-400">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-[17px] font-semibold text-white group-hover:text-sky-200">{t}</h3>
              <p className="text-[15px] leading-relaxed text-slate-300">{b}</p>
              <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm text-sky-300">{link} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="When we are not the right choice">
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <ul className="border-t border-white/10">{NOT_US.map((n) => <li key={n} className="border-b border-white/10 py-4 text-[15px] text-slate-200">{n}</li>)}</ul>
          <p className="text-[15px] leading-relaxed text-slate-300">We would rather say so in the first call than lose a client six months in. If one of these applies, we will tell you, and where we can, point you to a better fit. Everything else, from a first app to a <Link to="/unified-business-platform" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">unified platform with an AI layer</Link>, is what we do every day.</p>
        </div>
      </Section>

      <FaqList faqs={FAQ} />
      <CtaBand title="See for yourself on a first call" sub="Tell us what you want to build. You get questions, an approach and a fixed price for a small first phase, usually within two business days." />
    </>
  );
}
