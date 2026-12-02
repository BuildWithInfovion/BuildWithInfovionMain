// Unified platform pages (Data/platforms.js): the interactive platform window, the "scattered tools
// to one platform" picture, the layers, what a firm gets, how a long build runs, costs and FAQs.
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { GhostButton, GlowButton } from "../../components/fx/Fx";
import { AnswerBox, CtaBand, FaqList, PageHero, Section } from "../../components/site/Ui";
import UnifiedConsole from "../../components/platform/UnifiedConsole";
import ToolSprawl from "../../components/platform/ToolSprawl";
import { PLATFORMS, PLATFORM_LAYERS, PLATFORM_STAGES } from "../../Data/platforms";
import { COMPANY, SITE } from "../../Data/company";
import { ORG_ID } from "../../lib/seo";

const LAYER_HUE = ["#e2e8f0", "#5eead4", "#cbd5e1", "#7dd3fc", "#94a3b8"];
const wa = (t) => `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(t)}`;

function Rows({ items }) {
  return (
    <dl className="mt-10 border-t border-white/10">
      {items.map(([t, b], i) => (
        <div key={t} className="grid gap-2 border-b border-white/10 py-6 sm:grid-cols-[18rem_1fr] sm:gap-6">
          <dt className="font-display text-[17px] font-semibold text-white"><span className="mr-4 inline-block w-6 font-mono text-sm font-normal text-slate-400">{String(i + 1).padStart(2, "0")}</span>{t}</dt>
          <dd className="text-[15px] leading-relaxed text-slate-300">{b}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function PlatformPage({ slug }) {
  const p = PLATFORMS.find((x) => x.slug === slug);
  const path = `/${p.slug}`;
  const trail = p.parent ? [p.parent, [p.trail, path]] : [[p.trail, path]];
  const contact = `/contact?interest=${p.contact}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE}${path}#service`,
    name: p.h1,
    serviceType: p.serviceType,
    ...(p.audience ? { audience: { "@type": "BusinessAudience", audienceType: p.audience } } : {}),
    description: p.answer,
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Country", name: "Singapore" }, { "@type": "Country", name: "United Arab Emirates" }, { "@type": "Country", name: "United Kingdom" }, { "@type": "Country", name: "United States" }],
    url: `${SITE}${path}`,
  };

  return (
    <>
      <Helmet>
        <title>{p.title}</title>
        <meta name="description" content={p.description} />
        <link rel="canonical" href={`${SITE}${path}`} />
        <meta property="og:title" content={p.title} />
        <meta property="og:description" content={p.description} />
        <meta property="og:url" content={`${SITE}${path}`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={p.title} />
        <meta name="twitter:description" content={p.description} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <PageHero trail={trail} kicker={p.kicker} title={p.h1} sub={p.sub}>
        <GlowButton to={contact}>{p.cta[0]} <ArrowRight className="h-4 w-4" /></GlowButton>
        <GhostButton href={wa(p.waText)}><MessageCircle className="h-4 w-4" /> WhatsApp</GhostButton>
      </PageHero>

      <section data-rv="" className="relative pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <UnifiedConsole {...p.console} />
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <AnswerBox q={p.answerQ}>{p.answer}</AnswerBox>
        </div>
      </section>

      <Section title={p.whyTitle}>
        <Rows items={p.why} />
      </Section>

      <section data-rv="" className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="heading-sheen max-w-3xl font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white sm:text-[2.6rem]">From scattered tools to one platform</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">Most firms already pay for good tools. The cost is in the gaps between them, where people move data by hand.</p>
          <ToolSprawl className="mt-8" />
        </div>
      </section>

      {p.modules && (
        <Section title={p.modulesTitle}>
          <div className="mt-10 grid gap-x-12 border-t border-white/10 md:grid-cols-2">
            {p.modules.map(([t, b]) => (
              <div key={t} className="border-b border-white/10 py-6">
                <h3 className="font-display text-[17px] font-semibold text-white">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{b}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section title={p.layersTitle || "What the platform is made of"} sub="Top to bottom, from what people see to the tools underneath.">
        <ol className="mt-10 space-y-2">
          {PLATFORM_LAYERS.map(([t, b], i) => (
            <li key={t} className="grid gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 sm:grid-cols-[16rem_1fr] sm:gap-8 sm:p-6" style={{ borderLeft: `2px solid ${LAYER_HUE[i]}` }}>
              <h3 className="font-display text-[17px] font-semibold text-white"><span className="mr-3 font-mono text-xs text-slate-400">L{i + 1}</span>{t}</h3>
              <p className="text-[15px] leading-relaxed text-slate-300">{b}</p>
            </li>
          ))}
        </ol>
      </Section>

      {p.calendar && (
        <Section title={p.calendarTitle} sub="The calendar is generated from each client's profile, so new clients get the right recurring work from day one.">
          <table className="mt-10 w-full border-t border-white/10 text-left">
            <tbody>
              {p.calendar.map(([c, items]) => (
                <tr key={c} className="border-b border-white/10 align-top">
                  <th scope="row" className="w-40 py-5 pr-6 font-display text-[16px] font-semibold text-white">{c}</th>
                  <td className="py-5 text-[15px] leading-relaxed text-slate-300">{items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      )}

      {p.buy && (
        <Section title={p.buyTitle}>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
            {p.buy.map(([t, b]) => (
              <div key={t} className="bg-cell p-7">
                <h3 className="font-display text-lg font-semibold text-white">{t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{b}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {p.industries && (
        <Section title="Built for your kind of business">
          <div className="mt-10 border-t border-white/10">
            {p.industries.map(([t, b, to, link]) => (
              <Link key={t} to={to} className="group grid gap-2 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.02] sm:grid-cols-[18rem_1fr_auto] sm:gap-8">
                <h3 className="font-display text-[17px] font-semibold text-white group-hover:text-sky-200">{t}</h3>
                <p className="text-[15px] leading-relaxed text-slate-300">{b}</p>
                <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm text-sky-300">{link} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Section title={p.stagesTitle}>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-5">
          {PLATFORM_STAGES.map(([t, when, b], i) => (
            <li key={t} className="bg-cell p-5">
              <p className="flex items-baseline justify-between gap-2"><span className="font-mono text-xs text-slate-400">{String(i + 1).padStart(2, "0")}</span><span className="font-mono text-[11px] text-teal-300">{when}</span></p>
              <h3 className="mt-3 font-display font-semibold text-white">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{b}</p>
            </li>
          ))}
        </ol>
      </Section>

      {(p.own || p.confidentiality) && (
        <Section title={p.own ? "What you own at the end" : "Confidentiality and data"}>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            {p.own
              ? <ul className="border-t border-white/10">{p.own.map((o) => <li key={o} className="border-b border-white/10 py-4 text-[15px] text-slate-200">{o}</li>)}</ul>
              : <p className="text-[15px] leading-relaxed text-slate-300">{p.confidentiality}</p>}
            {p.notFor && (
              <div className="rounded-2xl border border-white/10 p-7">
                <h3 className="font-display text-lg font-semibold text-white">When a custom platform is not the answer</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{p.notFor}</p>
              </div>
            )}
          </div>
        </Section>
      )}

      <Section title="Cost" sub="Infovion's indicative prices for 2026. Each phase is quoted in writing before it starts, in rupees or US dollars.">
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <table className="w-full border-t border-white/10 text-left">
            <tbody>
              {p.ranges.map(([k, v]) => (
                <tr key={k} className="border-b border-white/10">
                  <th scope="row" className="py-4 pr-6 text-[15px] font-medium text-slate-200">{k}</th>
                  <td className="py-4 text-right font-mono text-sm text-white">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div>
            <h3 className="font-display text-base font-semibold text-white">What moves the price</h3>
            <ul className="mt-3 space-y-2">{p.drivers.map((d) => <li key={d} className="text-[15px] leading-relaxed text-slate-300">{d}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section title="Further reading" className="pt-4">
        <div className="mt-8 grid gap-x-10 border-t border-white/10 md:grid-cols-2">
          {p.reading.map(([to, t, b]) => (
            <Link key={to} to={to} className="group flex items-start justify-between gap-4 border-b border-white/10 py-5">
              <span><span className="block font-display font-semibold text-white group-hover:text-sky-200">{t}</span><span className="mt-1 block text-sm text-slate-400">{b}</span></span>
              <ArrowUpRight className="mt-1 h-4 w-4 flex-shrink-0 text-slate-400 group-hover:text-sky-300" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Section>

      <FaqList faqs={p.faqs} />
      <CtaBand title={p.cta[0]} sub={p.cta[1]} primary={[p.cta[0], contact]} whatsappText={p.waText} />
    </>
  );
}
