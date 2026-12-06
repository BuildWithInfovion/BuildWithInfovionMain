// "What we build, shown running": six small working interfaces in a 2 × 3 grid (each plays once
// when it scrolls into view, then stays complete), followed by every service in a directory
// grouped into four pillars (Radix Accordion). The directory's links are all in the HTML, open or
// closed, so search engines and visitors without JavaScript reach every service page.
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { motion as Motion, useInView, useReducedMotion } from "motion/react";
import { PILLARS } from "../../Data/pillars";

const ease = [0.215, 0.61, 0.355, 1];
const tick = <Check className="h-3.5 w-3.5 flex-shrink-0 text-[#34D399]" strokeWidth={2.2} aria-hidden="true" />;

function Demo({ to, index, title, body, label, children }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.45 });
  const reduce = useReducedMotion();
  const on = seen || reduce;
  return (
    <Link ref={ref} to={to} className="group flex flex-col bg-paper transition-colors duration-300 hover:bg-surface2 focus-visible:relative focus-visible:z-10">
      <div aria-hidden="true" className="relative flex h-[17.5rem] items-center justify-center overflow-hidden border-b border-line px-6 py-6">
        {children(on)}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="idx">{index}</p>
        <h3 className="display mt-3 text-[1.2rem] leading-snug">{title}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{body}</p>
        <span className="mt-auto pt-5 text-[13px] font-medium text-ink underline decoration-line2 underline-offset-4 transition-colors group-hover:decoration-ink">{label}</span>
      </div>
    </Link>
  );
}

const CHAT = [["in", "Hi, is Dr Mehta free tomorrow morning?"], ["out", "Dr. Mehta has 10:30 am and 11:45 am tomorrow. Shall I book one?"], ["in", "10:30 please"], ["out", "Booked for 10:30 am. I will remind you in the morning."]];
function ChatScene({ on }) {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      {CHAT.map(([who, t], i) => (
        <Motion.p key={t} initial={{ opacity: 0, y: 10 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.4 }}
          className={`max-w-[85%] rounded-[6px] px-3 py-1.5 text-[12.5px] leading-snug ${who === "in" ? "border border-line bg-surface text-ink" : "ml-auto bg-accent text-[#fff]"}`}>{t}</Motion.p>
      ))}
      <Motion.p initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={{ duration: 0.4, delay: 1.9 }}
        className="mt-1 flex w-fit items-center gap-1.5 border border-line bg-surface px-2 py-1 font-mono text-[10.5px] text-ink">{tick}Written to the clinic's calendar</Motion.p>
    </div>
  );
}

const FIELDS = [["Supplier", "Shree Polymers Pvt Ltd"], ["GSTIN", "27ABCDS1234F1Z5"], ["Taxable value", "₹72,000.00"], ["GST 18%", "₹12,960.00"], ["Total", "₹84,960.00"]];
function InvoiceScene({ on }) {
  return (
    <div className="grid w-full max-w-sm grid-cols-[0.8fr_1fr] items-center gap-4">
      <div className="relative overflow-hidden border border-line bg-surface p-3">
        <div className="h-1.5 w-1/2 bg-line2" />
        <div className="mt-3 space-y-1.5">{[90, 70, 80, 60, 85, 50, 75].map((w, i) => <div key={i} className="h-1 bg-line" style={{ width: `${w}%` }} />)}</div>
        <div className="ml-auto mt-3 h-1.5 w-1/3 bg-line2" />
        <Motion.div initial={{ y: "-40%", opacity: 0 }} animate={on ? { y: ["-40%", "520%"], opacity: [0, 1, 1, 0] } : {}} transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
          className="absolute inset-x-0 top-0 h-6 border-b border-accent bg-accent-wash/70" />
      </div>
      <div>
        <dl className="space-y-1 font-mono text-[10.5px]">
          {FIELDS.map(([k, v], i) => (
            <Motion.div key={k} initial={{ opacity: 0, x: 8 }} animate={on ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, ease, delay: 0.5 + i * 0.2 }}>
              <dt className="text-faint">{k}</dt><dd className="truncate text-ink">{v}</dd>
            </Motion.div>
          ))}
        </dl>
        <Motion.p initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={{ duration: 0.4, delay: 1.7 }}
          className="mt-2 flex w-fit items-center gap-1.5 border border-line bg-surface px-2 py-1 font-mono text-[10.5px] text-ink">{tick}Posted to Tally</Motion.p>
      </div>
    </div>
  );
}

const CITIES = [["Pune", "Asia/Kolkata"], ["Dubai", "Asia/Dubai"], ["London", "Europe/London"], ["New York", "America/New_York"]];
function ClockScene({ on }) {
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  const hourIn = (tz) => (now ? Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: tz }).format(now)) % 24 : 0);
  return (
    <ul className="w-full max-w-xs space-y-3 border border-line bg-surface p-4">
      {CITIES.map(([city, tz], i) => {
        const h = hourIn(tz);
        const working = now && h >= 9 && h < 18;
        return (
          <Motion.li key={city} initial={{ opacity: 0, y: 8 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, ease, delay: 0.1 + i * 0.1 }}
            className="grid grid-cols-[4.2rem_1fr_2.8rem] items-center gap-3 text-[12.5px]">
            <span className="text-ink">{city}</span>
            <span className="relative h-[3px] bg-line">
              <span className="absolute inset-y-0 bg-line2" style={{ left: `${(9 / 24) * 100}%`, width: `${(9 / 24) * 100}%` }} />
              {now && <span className={`absolute top-1/2 h-2.5 w-[3px] -translate-x-1/2 -translate-y-1/2 ${working ? "bg-accent" : "bg-faint"}`} style={{ left: `${((h + now.getMinutes() / 60) / 24) * 100}%` }} />}
            </span>
            <span className="text-right font-mono text-[11px] text-muted">{now ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(now) : "--:--"}</span>
          </Motion.li>
        );
      })}
    </ul>
  );
}

const TRUCKS = [["MH12 QW 4471", "20 mm", 24.36], ["MH14 GT 9082", "Crushed sand", 18.92], ["MH12 KL 2210", "GSB", 26.1], ["MH42 AB 7713", "10 mm", 19.48]];
function LedgerScene({ on }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!on) return undefined;
    const timers = TRUCKS.map((_, i) => setTimeout(() => setShown(i + 1), 250 + i * 380));
    return () => timers.forEach(clearTimeout);
  }, [on]);
  const total = TRUCKS.slice(0, shown).reduce((s, t) => s + t[2], 0);
  return (
    <div className="w-full max-w-sm border border-line bg-surface p-4 font-mono text-[11px]">
      <p className="flex items-center justify-between text-faint"><span>Weighbridge, today</span><span className="text-ink tabular-nums">{total.toFixed(2)} t</span></p>
      <ul className="mt-2.5 divide-y divide-line">
        {TRUCKS.map(([v, m, w], i) => (
          <Motion.li key={v} initial={{ opacity: 0, x: -10 }} animate={i < shown ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.35, ease }}
            className="grid grid-cols-[1fr_auto_auto] gap-3 py-1.5"><span className="text-ink">{v}</span><span className="text-faint">{m}</span><span className="text-accent-text tabular-nums">{w.toFixed(2)} t</span></Motion.li>
        ))}
      </ul>
    </div>
  );
}

function PhoneScene({ on }) {
  return (
    <Motion.div initial={{ y: 80, opacity: 0 }} animate={on ? { y: 34, opacity: 1 } : {}} transition={{ duration: 0.9, ease }}
      className="w-44 self-end overflow-hidden rounded-t-[1.4rem] border border-b-0 border-line2 bg-surface p-1.5 pb-0">
      <img src="/product/parent-home-360.webp" alt="" width="360" height="780" loading="lazy" decoding="async" className="block w-full rounded-t-[1rem]" />
    </Motion.div>
  );
}

const CHECKS = ["Uptime monitor", "Nightly backup restored and checked", "Security updates applied"];
function UptimeScene({ on }) {
  const [resolved, setResolved] = useState(false);
  useEffect(() => {
    if (!on) return undefined;
    const t = setTimeout(() => setResolved(true), 2000);
    return () => clearTimeout(t);
  }, [on]);
  return (
    <div className="w-full max-w-sm border border-line bg-surface p-4">
      <div className="flex h-9 items-end gap-[3px]">
        {Array.from({ length: 30 }, (_, i) => (
          <Motion.span key={i} initial={{ scaleY: 0 }} animate={on ? { scaleY: 1 } : {}} transition={{ duration: 0.45, ease, delay: 0.2 + i * 0.02 }}
            className={`flex-1 origin-bottom ${i === 17 && !resolved ? "h-1/2 bg-[#F59E0B]" : "h-full bg-[rgba(59,130,246,.55)]"}`} />
        ))}
      </div>
      <ul className="mt-3 text-[12.5px] text-muted">
        {CHECKS.map((c, i) => (
          <li key={c} className="flex items-center justify-between gap-3 border-t border-line py-1.5">
            <span className="flex items-center gap-2">{i === 1 && !resolved ? <span className="h-3.5 w-3.5 rounded-full border border-[#FBBF24]" /> : tick}{c}</span>
            {i === 1 && <span className={`px-1.5 py-0.5 font-mono text-[10px] ${resolved ? "border border-line text-muted" : "bg-[rgba(251,191,36,.12)] text-[#FCD34D]"}`}>{resolved ? "Resolved" : "Checking"}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

const DEMOS = [
  ["/services/ai-agent-development", "AI agents on WhatsApp, chat and voice", "Assistants that answer from your own information, book and update in your systems, and pass to a person when they should.", ChatScene, "AI agent development"],
  ["/services/ai-automation", "Documents read and posted for you", "Invoices, forms and orders extracted, checked against your rules and entered into Tally or your ERP.", InvoiceScene, "Workflow and AI automation"],
  ["/services/offshore-software-development-india", "A team inside your working day", "For clients abroad: developers in Pune whose hours overlap yours, quoted in your currency.", ClockScene, "Outsourcing development to India"],
  ["/manufacturing-software-development", "ERP shaped around your operation", "Stock, sales, production and accounts in one system, connected to the weighbridge, machines and tablets on your floor.", LedgerScene, "Manufacturing ERP and shop floor software"],
  ["/services/mobile-app-development", "Mobile apps people actually open", "Android, iOS and installable web apps, with payments, notifications and offline use.", PhoneScene, "Mobile app development"],
  ["/services/software-maintenance-support", "Software that stays up", "Maintenance contracts with monitoring, tested backups and response times in writing.", UptimeScene, "Software maintenance and AMC"],
];

export default function ServicesArch() {
  return (
    <section id="services" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <div className="arch-grid items-end gap-y-4">
          <div className="col-span-12 lg:col-span-7">
            <p className="idx">04 — Services</p>
            <h2 className="display mt-4 text-[2.1rem] leading-[1.05] sm:text-5xl">What we build, shown running</h2>
          </div>
          <p className="col-span-12 max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Six of the things we build most, each as a small working screen. Every one links to the service page with scope, prices and timelines.
          </p>
        </div>

        <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {DEMOS.map(([to, title, body, Scene, label], i) => (
            <Demo key={to} to={to} index={`${String(i + 1).padStart(2, "0")} / 06`} title={title} body={body} label={label}>{(on) => <Scene on={on} />}</Demo>
          ))}
        </div>

        {/* The full directory */}
        <div className="arch-grid mt-20 gap-y-8">
          <div className="col-span-12 lg:col-span-4">
            <h3 className="display text-[1.6rem] leading-tight">Every service, in four pillars</h3>
            <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-muted">Eighteen services and the specialist pages around them. Open a pillar to see what sits inside it.</p>
            <Link to="/services" className="btn-b mt-6 inline-flex px-5 py-3 text-[14px]">All services, with prices</Link>
          </div>
          <Accordion.Root type="multiple" defaultValue={["engineering"]} className="col-span-12 border-t border-line lg:col-span-8">
            {PILLARS.map((p, i) => (
              <Accordion.Item key={p.key} value={p.key} className="border-b border-line">
                <Accordion.Header asChild>
                  <h4>
                    <Accordion.Trigger className="group flex w-full items-baseline gap-5 py-5 text-left">
                      <span className="idx w-14 flex-shrink-0">{String(i + 1).padStart(2, "0")} / 04</span>
                      <span className="flex-1">
                        <span className="display block text-[1.25rem]">{p.name}</span>
                        <span className="mt-1 block text-[14px] text-muted">{p.line}</span>
                      </span>
                      <span className="idx hidden sm:inline">{p.items.length}</span>
                      <Plus className="h-4 w-4 flex-shrink-0 self-center text-ink transition-transform duration-300 group-data-[state=open]:rotate-45" strokeWidth={1.5} aria-hidden="true" />
                    </Accordion.Trigger>
                  </h4>
                </Accordion.Header>
                <Accordion.Content forceMount className="acc-content data-[state=closed]:hidden">
                  <ul className="grid gap-x-8 pb-6 pl-0 sm:grid-cols-2 sm:pl-[4.75rem]">
                    {p.items.map(([to, name, line]) => (
                      <li key={to} className="border-t border-line">
                        <Link to={to} className="group block py-3">
                          <span className="block text-[14.5px] font-medium text-ink group-hover:underline group-hover:decoration-line2 group-hover:underline-offset-4">{name}</span>
                          <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-faint">{line}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
