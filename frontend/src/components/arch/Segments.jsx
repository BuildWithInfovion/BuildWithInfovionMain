// "Who we build for": five kinds of client on an asymmetric 7/5 + 4/4/4 grid. Each card carries a
// small working artefact of that client's world instead of an illustration: a shop-floor strip,
// a bid compliance matrix, an accessibility checklist, the working day across four cities (live,
// from the visitor's clock) and Cyvion's alert funnel. Sample figures are marked as such.
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SEG = [
  {
    key: "business", span: "lg:col-span-7", who: "Businesses and manufacturers",
    promise: "Replace the spreadsheets, calls and paper that run your operations.",
    rows: ["ERP, production and shop-floor systems", "CRM, dealer and customer portals", "Billing and inventory, with Tally integration", "AI agents and WhatsApp automation"],
    links: [["/unified-business-platform", "Unified platforms"], ["/software-development-for-small-business", "Software for growing businesses"], ["/manufacturing-software-development", "Manufacturing software"], ["/services/erp-crm-development", "ERP and CRM development"]],
  },
  {
    key: "tender", span: "lg:col-span-5", who: "Tender bidders and system integrators",
    promise: "Won a tender with a software scope, or about to bid on one? We are the technology team behind your bid.",
    rows: ["Technical proposal, architecture and compliance matrix before you bid", "Portals, apps and MIS built to the SRS, for government or private buyers", "Accessibility, security audit and acceptance testing, through to sign-off", "Delivered under your name and maintained under the AMC"],
    note: "You hold the contract and the eligibility; we work under an NDA as your development partner.",
    links: [["/software-partner-for-government-tenders", "Technology partner for tenders"], ["/company-profile", "Company profile for vendor registration"]],
  },
  {
    key: "public", span: "lg:col-span-4", who: "Institutions and government",
    promise: "Portals, dashboards and services that pass accessibility and security review.",
    rows: ["GIGW 3.0 websites and citizen service portals", "MIS dashboards for departments and PSUs", "School ERP for K-12 schools, in daily use", "Data hosted in India"],
    links: [["/government", "Government and e-governance"], ["/school-management-software", "Infovion School ERP"]],
  },
  {
    key: "abroad", span: "lg:col-span-4", who: "Companies outside India",
    promise: "A senior team in Pune, a fixed price, and working hours that overlap with yours.",
    rows: ["MVPs and product builds for startups", "Dedicated developers on a monthly contract", "Prices in your currency, contracts signed remotely"],
    links: [["/offshore-software-development-usa", "United States"], ["/offshore-software-development-uk", "United Kingdom"], ["/offshore-software-development-dubai-uae", "UAE"], ["/offshore-software-development-europe", "Europe"], ["/offshore-software-development-australia", "Australia"]],
  },
  {
    key: "security", span: "lg:col-span-4", who: "Security teams and banks",
    promise: "Cyvion investigates every alert your SIEM and EDR raise, with the evidence behind each verdict.",
    rows: ["Every alert triaged, nothing left in the queue", "Exposure ranked by known exploitation", "Incident reports drafted for CERT-In's six-hour clock", "Hosted, or inside your own network"],
    note: "Cyvion is our own platform, in early access.",
    links: [["/cyvion", "Cyvion overview"], ["/cyvion/banks-financial-services", "Cyvion for banks and finance"]],
  },
];

const CITIES = [["Pune", "Asia/Kolkata"], ["Dubai", "Asia/Dubai"], ["London", "Europe/London"], ["New York", "America/New_York"]];

function Clocks() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const parts = (tz) => {
    if (!now) return { h: 0, label: "--:--" };
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz }).formatToParts(now);
    const h = Number(f.find((p) => p.type === "hour").value) % 24;
    const m = Number(f.find((p) => p.type === "minute").value);
    return { h: h + m / 60, label: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` };
  };
  return (
    <div className="border border-line bg-surface">
      <p className="flex items-center justify-between border-b border-line px-3 py-2"><span className="idx">Working day, now</span><span className="idx">09–18 h</span></p>
      <ul className="space-y-2.5 px-3 py-3">
        {CITIES.map(([city, tz]) => {
          const { h, label } = parts(tz);
          const working = now && h >= 9 && h < 18;
          return (
            <li key={city} className="grid grid-cols-[4.6rem_1fr_2.8rem] items-center gap-3 text-[12.5px]">
              <span className="text-ink">{city}</span>
              <span className="relative h-[3px] bg-line">
                <span className="absolute inset-y-0 bg-line2" style={{ left: `${(9 / 24) * 100}%`, width: `${(9 / 24) * 100}%` }} />
                {now && <span className={`absolute top-1/2 h-2.5 w-[3px] -translate-x-1/2 -translate-y-1/2 ${working ? "bg-accent" : "bg-faint"}`} style={{ left: `${(h / 24) * 100}%` }} />}
              </span>
              <span className={`text-right font-mono text-[11.5px] tabular-nums ${working ? "text-ink" : "text-faint"}`}>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Artefact({ k }) {
  if (k === "business") return (
    <div className="grid grid-cols-3 border border-line bg-surface">
      {[["Line efficiency", "87%", [40, 55, 62, 58, 71, 80, 87]], ["Orders today", "248", [12, 18, 15, 22, 26, 24, 31]], ["Stock turns", "6.4×", [4, 4.6, 5.1, 5.4, 5.9, 6.1, 6.4]]].map(([t, v, s], i) => {
        const max = Math.max(...s);
        return (
          <div key={t} className={`p-3 ${i ? "border-l border-line" : ""}`}>
            <p className="text-[11px] text-faint">{t}</p>
            <p className="mt-1 font-mono text-[18px] text-ink">{v}</p>
            <svg viewBox="0 0 70 18" className="mt-2 h-[18px] w-full" preserveAspectRatio="none" aria-hidden="true">
              <polyline points={s.map((y, j) => `${j * (70 / (s.length - 1))},${18 - (y / max) * 16}`).join(" ")} fill="none" stroke="#3B82F6" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        );
      })}
      <p className="col-span-3 border-t border-line px-3 py-1.5 font-mono text-[10.5px] text-faint">Sample plant dashboard</p>
    </div>
  );
  if (k === "tender") return (
    <table className="w-full border border-line bg-surface text-left text-[11.5px]">
      <caption className="border border-b-0 border-line px-3 py-2 text-left"><span className="idx">Compliance matrix · technical bid</span></caption>
      <tbody>
        {[["SRS 4.2.1", "Role-based access, 6 roles"], ["SRS 5.1", "GIGW 3.0 and WCAG 2.1 AA"], ["SRS 6.3", "CERT-In logging, 180 days"], ["SRS 7.2", "Data hosted in India"]].map(([c, r]) => (
          <tr key={c} className="border-t border-line"><td className="px-3 py-1.5 font-mono text-faint">{c}</td><td className="px-3 py-1.5 text-muted">{r}</td><td className="px-3 py-1.5 text-right font-mono text-[10.5px] text-[#34D399]">Compliant</td></tr>
        ))}
      </tbody>
    </table>
  );
  if (k === "public") return (
    <ul className="border border-line bg-surface text-[12px]">
      {[["Text contrast", "4.5 : 1"], ["Keyboard only", "Pass"], ["Screen reader", "Pass"], ["Bilingual content", "EN · HI · MR"]].map(([a, b], i) => (
        <li key={a} className={`flex items-center justify-between px-3 py-2 ${i ? "border-t border-line" : ""}`}><span className="text-muted">{a}</span><span className="font-mono text-[11px] text-ink">{b}</span></li>
      ))}
    </ul>
  );
  if (k === "abroad") return <Clocks />;
  return (
    <div data-dark className="border border-white/[0.08] bg-surface p-3 text-[#E2E8F0]">
      <p className="flex justify-between font-mono text-[10.5px] text-[#8792A3]"><span>cyvion · last 24 h</span><span>sample</span></p>
      <ol className="mt-3 space-y-1.5 font-mono text-[11.5px]">
        {[["Alerts raised", "18,402", "100%"], ["Investigated", "18,402", "100%"], ["Cases opened", "6", "4%"], ["Awaiting decision", "2", "2%"]].map(([a, b, w], i) => (
          <li key={a} className="grid grid-cols-[1fr_auto] items-center gap-3">
            <span className="relative">
              <span className="absolute inset-y-0 left-0 bg-[#7CC4FF]/15" style={{ width: w }} aria-hidden="true" />
              <span className={`relative px-1.5 ${i === 3 ? "text-[#FCA5A5]" : ""}`}>{a}</span>
            </span>
            <span className="tabular-nums">{b}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Segments() {
  return (
    <section id="who" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <div className="arch-grid items-end gap-y-4">
          <div className="col-span-12 lg:col-span-7">
            <p className="idx">02 — Who we build for</p>
            <h2 className="display mt-4 text-[2.1rem] leading-[1.05] sm:text-5xl">Five kinds of client, one engineering team</h2>
          </div>
          <p className="col-span-12 max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            From startups to companies with more than 200 people. The same people plan, build and support every project, whoever it is for.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-12" data-stagger>
          {SEG.map((s, i) => (
            <article key={s.key} className={`flex flex-col bg-paper p-6 sm:p-8 ${s.span} ${i < 2 ? "md:col-span-1" : ""} ${i === 4 ? "md:col-span-2 lg:col-span-4" : ""}`}>
              <p className="flex items-baseline justify-between gap-4">
                <span className="text-[13px] font-medium text-ink">{s.who}</span>
                <span className="idx">{String(i + 1).padStart(2, "0")} / 05</span>
              </p>
              <h3 className={`display mt-5 leading-[1.15] ${i < 2 ? "text-[1.6rem] sm:text-[1.85rem]" : "text-[1.35rem]"}`}>{s.promise}</h3>
              <div className="mt-6"><Artefact k={s.key} /></div>
              <ul className={`mt-6 grid border-t border-line ${i === 0 ? "sm:grid-cols-2 sm:gap-x-6" : ""}`}>
                {s.rows.map((r) => <li key={r} className="border-b border-line py-2.5 text-[14px] leading-snug text-muted">{r}</li>)}
              </ul>
              {s.note && <p className="mt-4 text-[13px] leading-relaxed text-faint">{s.note}</p>}
              <p className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
                {s.links.map(([to, t]) => <Link key={to} to={to} className="text-[13.5px] font-medium text-ink underline decoration-line2 underline-offset-4 transition-colors hover:decoration-ink">{t}</Link>)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
