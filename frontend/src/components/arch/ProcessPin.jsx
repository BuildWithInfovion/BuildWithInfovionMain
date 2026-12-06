// "One project, start to finish". On desktop the section pins (GSAP ScrollTrigger) and the scroll
// moves the sample company's system through the four stages: field notes from listening, the
// blueprint, the build on staging, and the live system handed over. The step list on the left
// follows along and each step can be clicked. Phones, short screens and reduced motion get the
// four stages one after another, each with its own picture. All the text is in the HTML.
import React, { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { loadGsap, prefersReduced } from "../../lib/motion";

const CHAPTERS = [
  ["Listen", "We start with the people who will use it.", "Time with your team to see how orders, stock, approvals and reports really move today, and where they get stuck."],
  ["Blueprint", "Then we draw the system before we build it.", "Modules, roles, data and integrations worked out on paper, with a price and timeline fixed in writing."],
  ["Build", "Working software every two weeks.", "The web app, the mobile app and the admin side, released fortnightly on a link your team can open and try."],
  ["Run", "Live, supported, and yours.", "Launch, training and support, with the source code, database and cloud accounts transferred to you."],
];
const URLS = ["notes / discovery", "blueprint-v2.pdf", "staging.your-company.app", "your-company.app"];

const NOTES = [
  ["Sales desk", "Orders arrive on WhatsApp and phone calls", "left-[4%] top-[14%]"],
  ["Stores", "Stock is counted in three spreadsheets", "right-[4%] top-[9%]"],
  ["Accounts", "Approvals wait on paper and signatures", "left-[8%] bottom-[12%]"],
  ["Directors", "Month-end reports take two days", "right-[6%] bottom-[16%]"],
];
const MODULES = [["Orders", "left-[5%] top-[12%]"], ["Inventory", "right-[5%] top-[12%]"], ["Approvals", "left-[5%] bottom-[12%]"], ["Reports", "right-[5%] bottom-[12%]"]];
const HANDOVER = ["Source code in your GitHub organisation", "Database in your cloud account", "Domain and DNS in your name", "Runbook, admin training, 30 days of support"];

function Frame({ k, children }) {
  return (
    <div className="surface relative flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <span className="truncate font-mono text-[11.5px] text-faint">{URLS[k]}</span>
        <span className={`tag ${k === 3 ? "tag-live" : ""}`}>{["DISCOVERY", "BLUEPRINT", "SPRINT 4 / 6", "LIVE"][k]}</span>
      </div>
      <div className="relative flex-1">{children}</div>
    </div>
  );
}

function AppScreen({ live }) {
  const bars = [38, 52, 46, 64, 58, 77, 70, 92, 84, 108, 99, 128];
  return (
    <div className="absolute inset-0 grid grid-cols-[1fr_7.5rem] gap-4 p-4">
      <div className="flex min-w-0 flex-col gap-3">
        <dl data-pp className="grid grid-cols-3 border border-line">
          {[["Orders today", "248"], ["Stock value", "₹38.4 L"], ["Awaiting approval", "6"]].map(([a, b], i) => (
            <div key={a} className={`px-3 py-2 ${i ? "border-l border-line" : ""}`}><dt className="text-[11px] text-faint">{a}</dt><dd className="font-mono text-[17px] text-ink">{b}</dd></div>
          ))}
        </dl>
        <div data-pp className="flex-1 border border-line p-3">
          <p className="flex justify-between text-[11.5px]"><span className="font-medium text-ink">Orders, last 12 weeks</span><span className="font-mono text-faint">+31%</span></p>
          <svg viewBox="0 0 240 70" className="mt-2 h-[calc(100%-1.5rem)] w-full" preserveAspectRatio="none" aria-hidden="true">
            {bars.map((b, i) => <rect key={i} x={i * 20 + 3} width="14" y={70 - b * 0.52} height={b * 0.52} fill={i === bars.length - 1 ? "#3B82F6" : "#2A3242"} />)}
          </svg>
        </div>
        <table data-pp className="w-full border border-line text-[11.5px]">
          <tbody>
            {[["#4471", "Sharma Traders", "Dispatched"], ["#4472", "Patil Builders", "Packed"], ["#4473", "Om Agencies", "New"]].map(([a, b, c]) => (
              <tr key={a} className="border-b border-line last:border-0"><td className="px-3 py-1.5 font-mono text-ink">{a}</td><td className="px-3 py-1.5 text-muted">{b}</td><td className="px-3 py-1.5 text-right font-mono text-[10.5px] text-faint">{c}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div data-pp className="flex flex-col self-center overflow-hidden rounded-[14px] border border-line2 bg-paper p-2">
        <div className="rounded-[9px] border border-line bg-surface p-2">
          <p className="text-[10px] font-medium text-ink">New order</p>
          <p className="mt-1 font-mono text-[9.5px] text-faint">Patil Builders</p>
          <div className="mt-2 space-y-1">{[80, 60, 70].map((w, i) => <div key={i} className="h-1.5 rounded-sm bg-line" style={{ width: `${w}%` }} />)}</div>
          <p className="mt-3 rounded-[4px] bg-accent py-1 text-center text-[9.5px] font-medium text-[#fff]">{live ? "Order placed" : "Place order"}</p>
        </div>
        <p className="mt-2 text-center font-mono text-[9px] text-faint">field app</p>
      </div>
    </div>
  );
}

function Layer({ k }) {
  if (k === 0) return (
    <Frame k={0}>
      <p data-pp className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-center sm:block font-mono text-[11px] leading-relaxed text-faint">3 sessions<br />9 people<br />14 pain points</p>
      {NOTES.map(([who, t, pos], i) => (
        <div key={who} data-pp className={`absolute w-[44%] border border-line bg-surface2 p-3 ${pos}`}>
          <p className="idx">Note {String(i + 1).padStart(2, "0")} · {who}</p>
          <p className="mt-2 text-[13.5px] leading-snug text-ink">{t}</p>
        </div>
      ))}
    </Frame>
  );
  if (k === 1) return (
    <Frame k={1}>
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(96,165,250,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.07) 1px, transparent 1px)", backgroundSize: "24px 24px" }} aria-hidden="true" />
      <svg data-pp viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {["M30 28 H50 V42", "M70 28 H50 V42", "M30 72 H50 V58", "M70 72 H50 V58"].map((d) => <path key={d} d={d} fill="none" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />)}
      </svg>
      {MODULES.map(([m, pos]) => (
        <div key={m} data-pp className={`absolute w-[38%] border border-dashed border-[#3B82F6] bg-surface/80 px-3 py-2.5 ${pos}`}>
          <p className="text-[13.5px] font-medium text-ink">{m}</p>
          <p className="font-mono text-[10.5px] text-accent-text">module · 3 roles</p>
        </div>
      ))}
      <div data-pp className="absolute left-1/2 top-1/2 w-[26%] -translate-x-1/2 -translate-y-1/2 border border-[#3B82F6] bg-accent-wash px-3 py-2 text-center">
        <p className="text-[12.5px] font-medium text-ink">One database</p>
        <p className="font-mono text-[10px] text-accent-text">PostgreSQL</p>
      </div>
      <p data-pp className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10.5px] text-ink">Fixed price and 12-week plan, signed</p>
    </Frame>
  );
  if (k === 2) return (
    <Frame k={2}>
      <AppScreen />
    </Frame>
  );
  return (
    <Frame k={3}>
      <AppScreen live />
      <div className="absolute bottom-4 left-4 w-[62%] border border-line2 bg-surface2 p-3 shadow-[0_24px_48px_-20px_rgba(0,0,0,.9)]">
        <p className="flex items-center justify-between"><span className="text-[12.5px] font-semibold text-ink">Handed over</span><span className="font-mono text-[10.5px] text-[#34D399]">uptime 99.95% · 30 d</span></p>
        <ul className="mt-2 space-y-1">
          {HANDOVER.map((h) => <li key={h} className="flex items-center gap-2 text-[12px] text-muted"><Check className="h-3.5 w-3.5 flex-shrink-0 text-[#34D399]" strokeWidth={2} aria-hidden="true" />{h}</li>)}
        </ul>
      </div>
    </Frame>
  );
}

function Head() {
  return (
    <div className="arch-grid items-end gap-y-4">
      <div className="col-span-12 lg:col-span-7">
        <p className="idx">01 — Process</p>
        <h2 className="display mt-4 text-[2.1rem] leading-[1.05] sm:text-5xl">One project, start to finish</h2>
      </div>
      <p className="col-span-12 max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
        How an idea becomes running software, shown on a sample company. The same four stages run every engagement, whatever the industry.
      </p>
    </div>
  );
}

export default function ProcessPin() {
  const root = useRef(null);
  const trigger = useRef(null);
  const [mode, setMode] = useState("static");
  const [step, setStep] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    const decide = () => setMode(mq.matches && !prefersReduced() ? "pin" : "static");
    decide();
    mq.addEventListener("change", decide);
    return () => mq.removeEventListener("change", decide);
  }, []);

  useEffect(() => {
    if (mode !== "pin") return undefined;
    let ctx;
    let alive = true;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (!alive || !root.current) return;
      ctx = gsap.context(() => {
        const layers = gsap.utils.toArray(".pp-layer");
        gsap.set(layers.slice(1), { autoAlpha: 0 });
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.45 },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const t = self.progress * tl.duration();
              const s = t < 0.7 ? 0 : t < 1.7 ? 1 : t < 2.7 ? 2 : 3;
              setStep((p) => (p === s ? p : s));
            },
          },
        });
        trigger.current = tl.scrollTrigger;
        for (let i = 1; i < 4; i++) {
          tl.to(layers[i - 1], { autoAlpha: 0, y: -12, scale: 0.985 }, i - 0.45)
            .fromTo(layers[i], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0 }, i - 0.32)
            .from(layers[i].querySelectorAll("[data-pp]"), { autoAlpha: 0, y: 10, stagger: 0.07 }, i - 0.28);
        }
        tl.to({}, { duration: 0.5 });
      }, root);
      ScrollTrigger.refresh();
    });
    return () => { alive = false; ctx?.revert(); trigger.current = null; };
  }, [mode]);

  // Clicking a step scrolls to its point in the pinned scene
  const go = (i) => {
    const st = trigger.current;
    if (!st) return;
    const y = st.start + ((i + (i ? 0.15 : 0)) / 3.5) * (st.end - st.start);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  if (mode === "static") {
    return (
      <section id="approach" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
        <div className="arch-wrap">
          <Head />
          <ol className="mt-14 space-y-16">
            {CHAPTERS.map(([t, h, b], i) => (
              <li key={t} className="arch-grid gap-y-6">
                <div className="col-span-12 md:col-span-5">
                  <p className="idx">{String(i + 1).padStart(2, "0")} / 04</p>
                  <h3 className="display mt-3 text-2xl">{t}</h3>
                  <p className="mt-2 text-[17px] text-ink">{h}</p>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{b}</p>
                </div>
                <div className="col-span-12 h-[400px] md:col-span-7" aria-hidden="true"><Layer k={i} /></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section id="approach" ref={root} className="arch-sec flex h-screen flex-col justify-center bg-paper py-10" data-rv="">
      <div className="arch-wrap w-full">
        <Head />
        <div className="arch-grid mt-10 items-stretch">
          <ol className="col-span-5 flex flex-col justify-center border-t border-line pr-8">
            {CHAPTERS.map(([t, h, b], i) => (
              <li key={t} className="border-b border-line">
                <button type="button" onClick={() => go(i)} aria-current={step === i ? "step" : undefined}
                  className="group relative block w-full py-5 text-left">
                  <span className="absolute left-0 top-[-1px] h-px bg-accent transition-[width] duration-500 ease-out" style={{ width: step === i ? "100%" : step > i ? "0%" : "0%" }} aria-hidden="true" />
                  <span className="flex items-baseline gap-4">
                    <span className={`idx transition-colors ${step === i ? "!text-accent-text" : ""}`}>{String(i + 1).padStart(2, "0")} / 04</span>
                    <span className={`display text-[1.4rem] transition-colors duration-300 ${step === i ? "" : "!text-[#4B5563] group-hover:!text-[#94A3B8]"}`}>{t}</span>
                  </span>
                  <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${step === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden pl-[4.6rem]">
                      <span className="mt-2 block text-[16px] text-ink">{h}</span>
                      <span className="mt-1.5 block max-w-sm text-[14px] leading-relaxed text-muted">{b}</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="relative col-span-7 h-[min(30rem,58vh)]" aria-hidden="true">
            {CHAPTERS.map((_, i) => <div key={i} className="pp-layer absolute inset-0"><Layer k={i} /></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
