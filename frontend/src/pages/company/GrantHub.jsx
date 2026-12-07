// Hub for grant-funded and tax-incentivised projects outside India: one table comparing what each
// scheme allows an overseas engineering partner, then a link to each scheme's page (Data/grants.js).
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { GhostButton, GlowButton } from "../../components/fx/Fx";
import { CtaBand, FaqList, LinkRow, PageHero, Section } from "../../components/site/Ui";
import { GRANT_HUB, GRANT_HUB_PAGE as P, GRANT_PAGES } from "../../Data/grants";
import { COMPANY, SITE, wa } from "../../Data/company";

const URL = `${SITE}${GRANT_HUB}`;

export default function GrantHub() {
  const list = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: P.h1,
    url: URL,
    description: P.description,
    inLanguage: "en-IN",
    dateModified: GRANT_PAGES[0].updated,
    publisher: { "@id": `${SITE}/#organization` },
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".answer-first"] },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: GRANT_PAGES.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${s.path}`, name: s.name })),
    },
  };
  return (
    <>
      <Helmet>
        <title>{P.title}</title>
        <meta name="description" content={P.description} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={P.title} />
        <meta property="og:description" content={P.description} />
        <meta property="og:url" content={URL} />
        <script type="application/ld+json">{JSON.stringify(list)}</script>
      </Helmet>

      <PageHero trail={[["Outsourcing to India", "/services/offshore-software-development-india"], ["Grant-funded projects", GRANT_HUB]]} kicker="Grant-funded projects" title={P.h1} sub={P.intro}>
        <GlowButton to="/contact?service=offshore-software-development-india">Request a scoping pack</GlowButton>
        <GhostButton href={wa("Hello Infovion, I'm planning a grant-funded software project.")}><MessageCircle className="h-4 w-4" /> WhatsApp</GhostButton>
      </PageHero>

      <Section className="!pt-0">
        <h2 className="max-w-3xl font-display text-[1.75rem] leading-tight text-white sm:text-[2.1rem]">{P.answerQ}</h2>
        <p className="answer-first mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">{P.answer}</p>
        <p role="note" className="mt-7 max-w-3xl border-l-2 border-sky-400/60 bg-white/[0.03] py-4 pl-5 pr-4 text-[15px] leading-relaxed text-slate-300">
          <strong className="font-semibold text-white">Grant decisions: </strong>Grant eligibility and funding approvals are decided solely by the respective government agency (e.g., Enterprise Singapore, Made Smarter, AusIndustry, LEO). Infovion provides fixed-price technical scoping, architecture, and software delivery.
        </p>

        <h2 className="mt-16 font-display text-2xl leading-tight text-white sm:text-[1.7rem]">Schemes compared (checked 7 December 2026)</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[52rem] text-left">
            <caption className="sr-only">Government grant and tax schemes for software projects, and how each treats an overseas engineering partner</caption>
            <thead>
              <tr className="border-b border-white/15 text-sm text-slate-400">
                <th scope="col" className="py-3 pr-4 font-medium">Scheme</th>
                <th scope="col" className="py-3 pr-4 font-medium">Country</th>
                <th scope="col" className="py-3 pr-4 font-medium">Support</th>
                <th scope="col" className="py-3 pr-4 font-medium">Overseas partner</th>
                <th scope="col" className="py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {GRANT_PAGES.map((s) => (
                <tr key={s.slug} className="border-b border-white/10 align-top">
                  <th scope="row" className="py-4 pr-4 text-[15px] font-normal">
                    <Link to={s.path} className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">{s.scheme.name}</Link>
                  </th>
                  <td className="py-4 pr-4 text-[15px] text-slate-300">{s.scheme.country}</td>
                  <td className="py-4 pr-4 text-[15px] text-slate-300">{s.scheme.support}</td>
                  <td className="py-4 pr-4 text-[15px] text-slate-300">{s.scheme.overseas}</td>
                  <td className="py-4 text-[15px] text-slate-200">{s.scheme.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-400">Each scheme page lists the agency sources it was checked against. Rules change; confirm with the agency or your adviser before you apply.</p>
      </Section>

      <Section kicker="By scheme" title="One page for each scheme" className="py-12">
        <div className="mt-8 grid border-t border-white/10 md:grid-cols-2 md:gap-x-12">
          {GRANT_PAGES.map((s) => <LinkRow key={s.slug} to={s.path} icon={s.icon} title={s.name} body={s.card} />)}
        </div>
      </Section>

      <Section kicker="Every scheme" title="What every client receives before applying" className="py-12">
        <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {[
            ["Written technical architecture", "Components, data flow, integrations, hosting and security controls."],
            ["Fixed-price quotation in your currency", "SGD, GBP, AUD, EUR, AED or USD, itemised by deliverable."],
            ["Milestone schedule", "Acceptance criteria and payment points, planned around the scheme's approval."],
            ["Measurable ROI metrics", "A baseline measured before the build, and the same figures reported after go-live."],
            ["Ownership", "100% of the source code and IP assigned to you on payment; code in your repository from the first commit."],
            ["Registration", `Udyam-registered MSME in India (${COMPANY.udyam}), Pune; working hours 9 am to 10 pm India time, seven days a week.`],
          ].map(([k, v]) => (
            <div key={k} className="bg-[#080a0f] p-6">
              <dt className="font-display text-[17px] text-white">{k}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-slate-400">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <FaqList faqs={P.faqs} />
      <CtaBand title="Plan a grant-funded project on a fixed scope" primary={["Request a scoping pack", "/contact?service=offshore-software-development-india"]} whatsappText="Hello Infovion, I'm planning a grant-funded software project." />
    </>
  );
}
