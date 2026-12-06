// "Systems we have designed, ready to build": the six solution blueprints as one product-suite
// panel instead of six stacked dashboards. Radix Tabs (vertical list on desktop, a scrolling row on
// phones); each panel holds the system's main chart (visx), its headline figures, budget and
// timeline, and a link to the full blueprint. Every panel is in the HTML (inactive ones are
// hidden with CSS), so all six are readable by search engines.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import * as Tabs from "@radix-ui/react-tabs";
import { motion as Motion } from "motion/react";
import { SHOWCASE, showcasePath } from "../../Data/showcase";
import BlueprintChart from "./BlueprintCharts";

const ease = [0.215, 0.61, 0.355, 1];

export default function SolutionsShowcase() {
  const [tab, setTab] = useState(SHOWCASE[0].slug);
  return (
    <section id="work" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <div className="arch-grid items-end gap-y-4">
          <div className="col-span-12 lg:col-span-7">
            <p className="idx">05 — Solutions</p>
            <h2 className="display mt-4 text-[2.1rem] leading-[1.05] sm:text-5xl">Systems we have designed, ready to build</h2>
          </div>
          <p className="col-span-12 max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Six blueprints worked through to modules, data flow, budget and timeline. Charts are design mockups with sample data, not client figures.
          </p>
        </div>

        <Tabs.Root value={tab} onValueChange={setTab} orientation="vertical" className="mt-14 grid border border-line bg-[#fff] lg:grid-cols-12">
          <Tabs.List aria-label="Solution blueprints" className="no-scrollbar flex overflow-x-auto border-b border-line bg-[#FAF9F6] lg:col-span-4 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r">
            {SHOWCASE.map((p, i) => (
              <Tabs.Trigger key={p.slug} value={p.slug}
                className="group relative flex min-w-[15rem] flex-shrink-0 items-baseline gap-4 border-r border-line px-5 py-4 text-left transition-colors data-[state=active]:bg-[#fff] lg:min-w-0 lg:border-b lg:border-r-0 lg:last:border-b-0">
                {tab === p.slug && <Motion.span layoutId="sol-tab" transition={{ duration: 0.3, ease }} className="absolute bottom-0 left-0 h-[2px] w-full bg-accent lg:inset-y-0 lg:h-auto lg:w-[2px]" aria-hidden="true" />}
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[14.5px] font-medium text-ink">{p.short}</span>
                  <span className="mt-0.5 block font-mono text-[11px] text-faint">{p.mock.app}</span>
                </span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className="lg:col-span-8">
            {SHOWCASE.map((p, i) => (
              <Tabs.Content key={p.slug} value={p.slug} forceMount className="p-6 outline-none data-[state=inactive]:hidden sm:p-8">
                <p className="idx">{String(i + 1).padStart(2, "0")} / {String(SHOWCASE.length).padStart(2, "0")} · {p.industry}</p>
                <h3 className="display mt-3 max-w-2xl text-[1.45rem] leading-snug sm:text-[1.6rem]">{p.title}</h3>
                <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">{p.summary}</p>

                <div className="mt-6 border border-line">
                  <p className="flex items-center justify-between gap-3 border-b border-line bg-[#FAF9F6] px-4 py-2">
                    <span className="truncate font-mono text-[11.5px] text-faint">{p.appUrl}</span>
                    <span className="text-[12px] font-medium text-ink">{p.slug === "ai-invoice-processing-tally" ? "Invoices this month, stage by stage" : p.slug === "hospital-management-system" ? "Beds by ward, now" : p.mock.chart.title}</span>
                  </p>
                  <div className="px-4 pb-3 pt-4"><BlueprintChart p={p} /></div>
                </div>

                <dl className="mt-6 grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
                  {p.mock.kpis.map(([k, v, n]) => (
                    <div key={k} className="border-b border-r border-line px-3 py-3">
                      <dt className="text-[11.5px] leading-snug text-faint">{k}</dt>
                      <dd className="mt-1 font-mono text-[17px] text-ink">{v}</dd>
                      <dd className="font-mono text-[10.5px] text-faint">{n}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                  <dl className="grid grid-cols-2 gap-x-10 gap-y-3 text-[14px]">
                    <div><dt className="idx">Budget, India</dt><dd className="mt-1.5 font-medium text-ink">{p.budget.india}</dd></div>
                    <div><dt className="idx">Budget, abroad</dt><dd className="mt-1.5 font-medium text-ink">{p.budget.usd}</dd></div>
                    <div className="col-span-2"><dt className="idx">Timeline</dt><dd className="mt-1.5 font-medium text-ink">{p.budget.timeline.split(/[,:]/)[0]}</dd></div>
                  </dl>
                  <div className="flex flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
                    <Link to={showcasePath(p)} className="btn-a inline-flex items-center justify-center px-5 py-3 text-[14px]">Read the blueprint<span className="sr-only">: {p.short}</span></Link>
                    <Link to={`/contact?interest=${encodeURIComponent(p.slug)}`} className="btn-b inline-flex items-center justify-center px-5 py-3 text-[14px]">Discuss a similar system</Link>
                  </div>
                </div>
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
        <p className="mt-6 text-[14px] text-muted">
          Delivered work is listed separately in our <Link to="/case-studies" className="font-medium text-ink underline decoration-line2 underline-offset-4 hover:decoration-ink">case studies</Link>.
        </p>
      </div>
    </section>
  );
}
