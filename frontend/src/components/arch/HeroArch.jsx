// Home hero. The headline is ordinary text in the HTML (Googlebot and screen readers read it
// whole); each line only slides up out of a mask, in CSS, so it paints on the first frame.
// Beside it, a live preview of the kind of system we build: a working operations console for a
// sample company, with orders arriving, an AI agent posting documents and approvals clearing.
// Every figure is sample data and labelled so. The preview starts moving only after the page has
// hydrated and stops when it leaves the screen.
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { prefersReduced } from "../../lib/motion";

const HEADLINE = ["Custom software,", "built around", "the way you work"];
const TRUST = ["Udyam-Registered MSME", "100% Code & Cloud Ownership", "Fixed-Price Scope", "Fortnightly Releases"];
const ease = [0.215, 0.61, 0.355, 1];

// Event feed: [time, source, text]
const FEED = [
  ["10:42:07", "agent", "Invoice SP/2291 read · 6 fields · GSTIN checked"],
  ["10:42:31", "whatsapp", "Order #4471 · Sharma Traders · 24 units"],
  ["10:43:02", "approval", "PO-118 approved by Finance · ₹1,84,000"],
  ["10:43:40", "agent", "Supplier reply drafted · awaiting review"],
  ["10:44:12", "stock", "SKU 20-MM-AGG below reorder level · PO raised"],
  ["10:44:55", "whatsapp", "Order #4472 · Patil Builders · 6 t"],
  ["10:45:21", "agent", "Bill KP-1187 held · qty exceeds GRN"],
  ["10:46:03", "report", "Daily MIS sent to 4 directors"],
  ["10:46:48", "approval", "Leave request · 2 days · approved"],
  ["10:47:15", "agent", "Invoice OL/7745 posted to Tally · ₹18,200"],
];
const SRC_TONE = { agent: "text-accent-text", whatsapp: "text-[#34D399]", approval: "text-[#FBBF24]", stock: "text-muted", report: "text-muted" };
const BARS = [12, 18, 26, 22, 31, 28, 36, 33, 41, 38, 30, 24];
const TABS = [["ops", "Operations"], ["agent", "AI agent"], ["approvals", "Approvals"]];
const QUEUE = [["PO-121", "Kaveri Packaging", "₹2,31,400", "Finance"], ["EXP-88", "Site visit, Nashik", "₹6,850", "Ops lead"], ["PO-122", "Om Logistics", "₹48,000", "Finance"]];

const inr = (n) => n.toLocaleString("en-IN");

function SystemPreview() {
  const [tab, setTab] = useState("ops");
  const [tickN, setTick] = useState(0);
  const [live, setLive] = useState(false);
  const ref = useRef(null);

  // Advance the feed every 2.4 s while the preview is on screen
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return undefined;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      setLive(e.isIntersecting);
      if (e.isIntersecting) timer = setInterval(() => setTick((t) => t + 1), 2400);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); };
  }, []);

  const orders = 248 + tickN * 2 + (tickN % 3 === 0 ? 1 : 0);
  const posted = 61 + Math.floor(tickN / 2);
  const awaiting = Math.max(2, 6 - (tickN % 5));
  const feed = Array.from({ length: 5 }, (_, i) => FEED[(tickN + i) % FEED.length]).reverse();
  const bars = BARS.map((b, i) => (i === BARS.length - 1 ? b + (tickN % 6) * 2 : b));
  const max = Math.max(...bars);

  return (
    <div ref={ref} className="surface relative overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]" role="group" aria-label="Preview of an operations system for a sample company">
      {/* window bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full border border-line2" />)}
        </span>
        <span className="truncate font-mono text-[11.5px] text-faint">https://<span className="text-ink">your-company.app</span>/operations</span>
        <span className={`tag ${live ? "tag-live" : ""}`}>{live ? "LIVE" : "PREVIEW"}</span>
      </div>

      <div className="grid grid-cols-[8.5rem_1fr] max-sm:grid-cols-1">
        {/* module rail */}
        <nav aria-label="Modules in the sample system" className="border-r border-line bg-paper p-3 max-sm:hidden">
          <p className="idx px-2 pb-2">Modules</p>
          {["Orders", "Inventory", "Approvals", "Accounts", "Reports", "AI agent"].map((m, i) => (
            <p key={m} className={`flex items-center justify-between rounded-[3px] px-2 py-1.5 text-[12.5px] ${i === 0 ? "bg-surface font-medium text-ink shadow-[0_0_0_1px_rgba(255,255,255,.1)]" : "text-muted"}`}>
              {m}{m === "Approvals" && <span className="font-mono text-[10.5px] text-[#FBBF24]">{awaiting}</span>}
            </p>
          ))}
        </nav>

        <div className="min-w-0 p-4 sm:p-5">
          {/* tabs */}
          <div role="tablist" aria-label="Preview views" className="flex gap-5 border-b border-line">
            {TABS.map(([k, label]) => (
              <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)}
                className={`relative -mb-px pb-2.5 text-[13px] font-medium transition-colors ${tab === k ? "text-ink" : "text-faint hover:text-ink"}`}>
                {label}
                {tab === k && <Motion.span layoutId="hero-tab" transition={{ duration: 0.3, ease }} className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" />}
              </button>
            ))}
          </div>

          <div role="tabpanel" aria-label={TABS.find(([k]) => k === tab)[1]} className="h-[19.5rem] pt-4 max-sm:h-auto">
            {tab === "ops" && (
              <div>
                <dl className="grid grid-cols-3 border border-line">
                  {[["Orders today", inr(orders), "+18% vs last Tue"], ["Stock value", "₹38.4 L", "4 SKUs low"], ["Awaiting approval", String(awaiting), "oldest 3 h"]].map(([k, v, n], i) => (
                    <div key={k} className={`px-3 py-2.5 ${i ? "border-l border-line" : ""}`}>
                      <dt className="text-[11.5px] text-faint">{k}</dt>
                      <dd className="mt-1 font-mono text-[19px] font-medium tracking-[-0.02em] text-ink tabular-nums">{v}</dd>
                      <dd className="font-mono text-[10.5px] text-faint">{n}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <p className="text-[12px] font-medium text-ink">Orders by hour</p>
                  <p className="font-mono text-[10.5px] text-faint">08:00 – 19:00</p>
                </div>
                <svg viewBox="0 0 240 60" className="mt-2 h-[60px] w-full" preserveAspectRatio="none" aria-hidden="true">
                  {bars.map((b, i) => (
                    <rect key={i} x={i * 20 + 3} width="14" y={60 - (b / max) * 56} height={(b / max) * 56}
                      fill={i === bars.length - 1 ? "#3B82F6" : "#2A3242"} style={{ transition: "y .6s cubic-bezier(.215,.61,.355,1), height .6s cubic-bezier(.215,.61,.355,1)" }} />
                  ))}
                </svg>
                <p className="idx mt-4 pb-2">Event log</p>
                <ol className="space-y-1 font-mono text-[11px] leading-[1.5]" aria-live="off">
                  {feed.slice(0, 3).map(([t, s, x], i) => (
                    <li key={`${t}-${tickN}-${i}`} className={`grid grid-cols-[4.2rem_4.6rem_1fr] gap-2 ${i === 0 && live ? "fade-in-up" : ""}`}>
                      <span className="text-faint">{t}</span><span className={SRC_TONE[s]}>{s}</span><span className="truncate text-muted">{x}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {tab === "agent" && (
              <div>
                <p className="text-[12.5px] text-muted">The agent reads documents and messages, acts in your systems and asks a person when it should.</p>
                <dl className="mt-3 grid grid-cols-2 border border-line">
                  <div className="px-3 py-2.5"><dt className="text-[11.5px] text-faint">Posted without touch</dt><dd className="mt-1 font-mono text-[19px] text-ink tabular-nums">{posted}</dd></div>
                  <div className="border-l border-line px-3 py-2.5"><dt className="text-[11.5px] text-faint">Held for a person</dt><dd className="mt-1 font-mono text-[19px] text-ink tabular-nums">3</dd></div>
                </dl>
                <ol className="mt-4 space-y-1.5 font-mono text-[11px] leading-[1.5]">
                  {feed.filter(([, s]) => s === "agent").concat(FEED.filter(([, s]) => s === "agent")).slice(0, 5).map(([t, , x], i) => (
                    <li key={`${t}-${i}`} className="grid grid-cols-[4.2rem_1fr] gap-2 border-b border-line pb-1.5"><span className="text-faint">{t}</span><span className="text-muted">{x}</span></li>
                  ))}
                </ol>
              </div>
            )}
            {tab === "approvals" && (
              <div>
                <p className="text-[12.5px] text-muted">Anything above a limit waits for the right person, on phone or desktop, with a full trail.</p>
                <table className="mt-3 w-full border border-line text-left text-[12px]">
                  <thead className="bg-paper text-[11px] text-faint"><tr><th className="px-3 py-2 font-medium">Ref</th><th className="px-3 py-2 font-medium">Item</th><th className="px-3 py-2 text-right font-medium">Amount</th><th className="px-3 py-2 font-medium max-sm:hidden">With</th></tr></thead>
                  <tbody>
                    {QUEUE.map(([r, it, amt, w]) => (
                      <tr key={r} className="border-t border-line"><td className="px-3 py-2 font-mono text-[11px] text-ink">{r}</td><td className="px-3 py-2 text-muted">{it}</td><td className="px-3 py-2 text-right font-mono text-[11px] text-ink">{amt}</td><td className="px-3 py-2 text-muted max-sm:hidden">{w}</td></tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 font-mono text-[11px] text-faint">Approve · reject · ask a question. Every decision is logged.</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="border-t border-line px-4 py-2 font-mono text-[10.5px] text-faint">Sample company and sample data. Your system is designed around your own process.</p>
    </div>
  );
}

export default function HeroArch() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* drawing-sheet grid behind the preview */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] lg:block"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "linear-gradient(90deg, transparent, #000 30%)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 30%)" }} />
      <div className="arch-wrap relative">
        <div className="arch-grid gap-y-12">
          <div className="col-span-12 lg:col-span-6 lg:pt-6">
            <p className="idx fade-in-up flex flex-wrap items-center gap-x-3 gap-y-1" style={{ "--d": "0ms" }}>
              <span>Infovion Technologies</span><span aria-hidden="true">/</span><span>Software engineering and AI automation</span>
            </p>
            <h1 className="display mt-6 text-[2.75rem] leading-[1.02] max-[369px]:text-[2.4rem] sm:text-[3.6rem] lg:text-[4.25rem] xl:text-[4.6rem]">
              {HEADLINE.map((l, i) => <span key={l} className="mask-line"><span style={{ "--i": i }}>{l}{i < HEADLINE.length - 1 ? " " : ""}</span></span>)}
            </h1>
            <p className="fade-in-up mt-6 max-w-xl text-[1.2rem] leading-snug text-ink sm:text-[1.35rem]" style={{ "--d": "260ms" }}>
              For manufacturers, tender bidders, schools, government departments, banks, hospitals and founders abroad.
            </p>
            <p className="hero-summary fade-in-up mt-5 max-w-xl text-[16px] leading-relaxed text-muted sm:text-[17px]" style={{ "--d": "340ms" }}>
              Web and mobile apps, ERP, SaaS, AI agents and automation, planned, built and supported by one team, for
              clients across India and abroad, at a price fixed in writing before work begins.
            </p>
            <div className="fade-in-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--d": "420ms" }}>
              <Link to="/contact" className="btn-a inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px]">Discuss a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/case-studies" className="btn-b inline-flex items-center justify-center px-6 py-3.5 text-[15px]">See our work</Link>
            </div>
          </div>
          <div className="fade-in-up col-span-12 lg:col-span-6 lg:pl-6" style={{ "--d": "380ms" }}>
            <SystemPreview />
          </div>
        </div>
      </div>

      {/* trust strip */}
      <div className="relative mt-16 border-t border-line bg-paper lg:mt-20">
        <ul className="arch-wrap grid grid-cols-2 lg:grid-cols-4" aria-label="How we work with every client">
          {TRUST.map((t, i) => (
            <li key={t} className={`flex items-baseline gap-3 py-5 text-[13.5px] font-medium text-ink ${i % 2 ? "border-l border-line pl-4 sm:pl-6" : "pr-4"} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}>
              <span className="idx">{String(i + 1).padStart(2, "0")}</span>{t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
