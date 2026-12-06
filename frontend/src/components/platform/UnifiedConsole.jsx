// A working picture of a unified platform: one app window where a firm's clients, work, documents
// and billing live together, with an AI orchestration feed acting across the tools the firm already
// uses and stopping for a person's approval where it matters. Four industries share one layout, so a
// visitor sees the same platform idea applied to their own kind of business.
// Everything in it is sample data. The window is decorative for assistive technology; the caption
// under it says in words what it shows.
import React, { useEffect, useRef, useState } from "react";

const VERTICALS = {
  accounting: {
    tab: "Accounting & CA firm",
    hue: "#5eead4",
    workspace: "Harbour & Co. Chartered Accountants",
    url: "ops.yourfirm.com/onboarding",
    nav: [["Inbox", 12], ["Clients", 248], ["Onboarding", 6], ["Recurring work", 41], ["Documents"], ["Time & billing"], ["Automations", 18], ["Reports"]],
    active: 2,
    record: "Meridian Freight Pte Ltd",
    recordKind: "New client onboarding",
    steps: ["KYC documents", "Engagement letter", "Ledger connected", "Bank feeds", "First filing scheduled"],
    queue: [
      ["GST return, Q3", "Lotus Dental", "30 Nov", "Associate", "In review"],
      ["Year-end accounts", "Kaveri Foods", "12 Dec", "Manager", "Drafting"],
      ["Payroll run", "Northpeak Studio", "28 Nov", "AI agent", "Done"],
      ["Annual return", "Meridian Freight", "15 Jan", "Partner", "Waiting on client"],
    ],
    feed: [
      ["Gmail", "Filed 9 attachments from the client under KYC and checked them against the checklist"],
      ["WhatsApp", "Asked the client for the missing director ID, with a secure upload link"],
      ["Docs", "Drafted the engagement letter from template v4 with the agreed fee"],
      ["Xero", "Linked the ledger and imported 1,212 transactions; 7 need a person to review"],
      ["Calendar", "Scheduled the first quarterly filing, with reminders to the client and the team"],
    ],
    approver: "Partner",
    gate: 2,
    metrics: [["Copy-pastes avoided this week", "1,284"], ["Staff hours saved this month", "96 h"], ["Clients onboarding", "6"]],
  },
  clinic: {
    tab: "Clinic group",
    hue: "#fda4af",
    workspace: "Northside Clinics · 3 branches",
    url: "ops.yourclinic.com/patients",
    nav: [["Inbox", 31], ["Patients", "4.2k"], ["Referrals", 9], ["Appointments", 64], ["Lab results", 14], ["Billing & claims"], ["Automations", 22], ["Reports"]],
    active: 2,
    record: "Referral #R-1043",
    recordKind: "Patient journey",
    steps: ["Referral received", "Insurance checked", "Appointment booked", "Consult notes", "Bill and follow-up"],
    queue: [
      ["Insurance claim", "Branch 2", "Today", "Billing desk", "Submitted"],
      ["Lab results to review", "Branch 1", "Today", "Doctor", "3 abnormal"],
      ["Follow-up calls", "All branches", "Tomorrow", "AI agent", "Done"],
      ["Stock re-order", "Pharmacy", "29 Nov", "Manager", "Approved"],
    ],
    feed: [
      ["Gmail", "Read the referral letter and created the patient record, with the reason for referral"],
      ["Insurer", "Checked cover and pre-authorisation for the procedure on the insurer's portal"],
      ["WhatsApp", "Offered three slots; the patient chose Thursday 11:30 and got a reminder"],
      ["Notes", "Drafted the discharge summary from the doctor's consult notes"],
      ["Billing", "Posted the bill, sent the claim and booked a follow-up in two weeks"],
    ],
    approver: "Doctor",
    gate: 3,
    metrics: [["Front-desk calls avoided this week", "412"], ["Claims sent same day", "94%"], ["Referrals in progress", "9"]],
  },
  manufacturing: {
    tab: "Manufacturer",
    hue: "#fcd34d",
    workspace: "Deccan Precision Components",
    url: "ops.yourplant.com/orders",
    nav: [["Inbox", 8], ["Orders", 37], ["Planning", 5], ["Inventory"], ["Quality", 3], ["Dispatch", 6], ["Automations", 15], ["Reports"]],
    active: 1,
    record: "Order SO-2381 · 4,000 flanges",
    recordKind: "Order to dispatch",
    steps: ["Order received", "Material reserved", "Production planned", "Quality checked", "Dispatched and invoiced"],
    queue: [
      ["Raw material PO", "Steel bar EN8", "Today", "Purchase", "Sent"],
      ["Machine maintenance", "CNC line 2", "Today", "Maintenance", "Due"],
      ["QC deviation", "SO-2377", "Today", "QC head", "Needs decision"],
      ["Dispatch plan", "4 trucks", "Tomorrow", "AI agent", "Drafted"],
    ],
    feed: [
      ["Gmail", "Turned the customer's purchase order PDF into sales order SO-2381"],
      ["Inventory", "Reserved 2.4 t of EN8 bar; raised a purchase request for the shortfall"],
      ["Planner", "Slotted the job on CNC lines 1 and 3 without moving other due dates"],
      ["Tablet", "Flagged 1 of 50 sampled parts out of tolerance and held the batch"],
      ["Tally", "Raised the tax invoice and shared dispatch details with the customer"],
    ],
    approver: "QC head",
    gate: 3,
    metrics: [["Re-typed entries avoided this week", "860"], ["Orders on time", "97%"], ["Open orders", "37"]],
  },
  services: {
    tab: "Consultancy or agency",
    hue: "#c4b5fd",
    workspace: "Atlas Consulting",
    url: "ops.yourcompany.com/engagements",
    nav: [["Inbox", 17], ["Clients", 58], ["Engagements", 12], ["Timesheets"], ["Resourcing", 4], ["Invoices"], ["Automations", 11], ["Reports"]],
    active: 2,
    record: "Market entry study · Solace Foods",
    recordKind: "Client engagement",
    steps: ["Proposal signed", "Kick-off", "Workstreams running", "Client review", "Invoice and renewal"],
    queue: [
      ["Weekly status report", "Solace Foods", "Fri", "AI agent", "Drafted"],
      ["Resourcing request", "Two analysts", "Mon", "Ops lead", "Open"],
      ["Timesheet gaps", "This week", "Today", "AI agent", "Reminded"],
      ["Renewal proposal", "Halcyon Retail", "5 Dec", "Director", "In review"],
    ],
    feed: [
      ["HubSpot", "Turned the won deal into an engagement with budget, team and milestones"],
      ["Slack", "Posted the kick-off summary and the first week's tasks to the team channel"],
      ["Timesheets", "Collected hours from 6 people and compared them with the budget"],
      ["Docs", "Drafted this week's client report from the tasks, notes and hours"],
      ["Stripe", "Sent the milestone invoice and set up the renewal reminder"],
    ],
    approver: "Director",
    gate: 3,
    metrics: [["Status reports drafted this month", "48"], ["Billable hours captured", "99%"], ["Live engagements", "12"]],
  },
};

const ORDER = ["accounting", "clinic", "manufacturing", "services"];
// phase → steps completed; phase p shows p feed items. The item at `gate` waits one beat for approval.
const STEP_AT = [0, 1, 1, 1, 2, 3, 4, 5, 5, 5];
const TICK = 1500;
const LAST = STEP_AT.length - 1;

function Mono({ name, hue }) {
  return (
    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-[5px] text-[10px] font-semibold text-[#0a0d14]" style={{ background: hue }} aria-hidden="true">
      {name[0]}
    </span>
  );
}

export default function UnifiedConsole({ only, initial = "accounting", caption = true }) {
  const keys = only ? [only] : ORDER;
  const [key, setKey] = useState(only || initial);
  const [p, setP] = useState(LAST - 1);
  const [live, setLive] = useState(false);
  const ref = useRef(null);
  const v = VERTICALS[key];

  // Play only while the window is on screen, and never for visitors who prefer reduced motion.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!live) return undefined;
    const t = setInterval(() => setP((x) => (x >= LAST ? 0 : x + 1)), TICK);
    return () => clearInterval(t);
  }, [live]);

  const choose = (k) => { setKey(k); setP(0); };
  const done = STEP_AT[p];
  const shown = Math.min(p, v.feed.length);
  const approved = p >= v.gate + 2;

  return (
    <figure className="uc relative" style={{ "--uc": v.hue }} data-live={live ? "" : undefined}>
      {keys.length > 1 && (
        <div role="tablist" aria-label="Choose an industry" className="mb-4 flex flex-wrap gap-2">
          {keys.map((k) => (
            <button key={k} role="tab" type="button" aria-selected={k === key} onClick={() => choose(k)}
              className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${k === key ? "border-white/30 bg-white/[0.08] text-white" : "border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200"}`}>
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: VERTICALS[k].hue }} aria-hidden="true" />
              {VERTICALS[k].tab}
            </button>
          ))}
        </div>
      )}

      <div ref={ref} aria-hidden="true" data-dark="" className="uc-window overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0e15] shadow-[0_40px_120px_-40px_rgba(0,0,0,.9)]">
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-white/[0.07] bg-[#0d1119] px-4 py-2.5">
          <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" /></span>
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-slate-400">{v.url}</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:block">Sample data</span>
        </div>

        <div className="grid min-h-[30rem] lg:grid-cols-[13rem_1fr_19rem]">
          {/* sidebar */}
          <aside className="hidden border-r border-white/[0.06] bg-[#0a0d13] p-3 lg:block">
            <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
              <span className="h-6 w-6 rounded-md" style={{ background: `linear-gradient(135deg, ${v.hue}, #0b0e15)` }} />
              <span className="line-clamp-2 text-[12px] font-medium leading-tight text-white">{v.workspace}</span>
            </div>
            <ul className="mt-3 space-y-0.5">
              {v.nav.map(([n, c], i) => (
                <li key={n} className={`flex items-center justify-between rounded-md px-2.5 py-1.5 text-[12.5px] ${i === v.active ? "bg-white/[0.07] text-white" : "text-slate-400"}`}>
                  <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-sm" style={{ background: i === v.active ? v.hue : "rgba(255,255,255,.18)" }} />{n}</span>
                  {c != null && <span className="font-mono text-[10.5px] text-slate-400">{c}</span>}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg border border-white/[0.06] p-2.5">
              <p className="text-[10.5px] uppercase tracking-wider text-slate-400">Connected</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[...new Set(v.feed.map(([t]) => t))].map((t) => (
                  <span key={t} className="flex items-center gap-1 rounded bg-white/[0.04] px-1.5 py-0.5 text-[10.5px] text-slate-300"><i className="uc-sync h-1.5 w-1.5 rounded-full" style={{ background: v.hue }} />{t}</span>
                ))}
              </div>
            </div>
          </aside>

          {/* record */}
          <section className="min-w-0 p-4 sm:p-6">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">{v.recordKind}</p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <p className="font-display text-lg font-semibold text-white sm:text-xl">{v.record}</p>
              <span className="rounded-full px-2 py-0.5 text-[11px] font-medium text-[#0a0d14]" style={{ background: v.hue }}>{done >= v.steps.length ? "Complete" : "In progress"}</span>
            </div>

            <ol className="mt-5 grid grid-cols-5 gap-1.5">
              {v.steps.map((s, i) => {
                const state = i < done ? "done" : i === done ? "now" : "next";
                return (
                  <li key={s} className="min-w-0">
                    <span className="block h-1 overflow-hidden rounded-full bg-white/[0.08]">
                      <span className="block h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: state === "done" ? "100%" : state === "now" ? "45%" : "0%", background: v.hue }} />
                    </span>
                    <span className={`mt-2 hidden truncate text-[11.5px] sm:block ${state === "next" ? "text-slate-400" : "text-slate-200"}`}>{s}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-2 text-[11.5px] text-slate-300 sm:hidden">Step {Math.min(done + 1, v.steps.length)} of {v.steps.length} · {v.steps[Math.min(done, v.steps.length - 1)]}</p>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {v.metrics.map(([k, n]) => (
                <div key={k} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                  <p className="font-display text-lg font-semibold tabular-nums text-white sm:text-xl">{n}</p>
                  <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-slate-400 sm:text-[11px]">{k}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium text-slate-300">Work queue</p>
                <p className="font-mono text-[10.5px] text-slate-400">one list, every tool</p>
              </div>
              <table className="mt-2 w-full text-left text-[12px]">
                <tbody>
                  {v.queue.map(([w, who, due, owner, st]) => (
                    <tr key={w} className="border-t border-white/[0.06]">
                      <td className="py-2.5 pr-2 text-slate-200"><span className="block truncate">{w}</span><span className="block truncate text-[11px] text-slate-400">{who}</span></td>
                      <td className="hidden py-2.5 pr-2 font-mono text-[11px] text-slate-400 sm:table-cell">{due}</td>
                      <td className="py-2.5 pr-2"><span className={`rounded px-1.5 py-0.5 text-[10.5px] ${owner === "AI agent" ? "text-[#0a0d14]" : "bg-white/[0.06] text-slate-300"}`} style={owner === "AI agent" ? { background: v.hue } : undefined}>{owner}</span></td>
                      <td className="py-2.5 text-right text-[11px] text-slate-400">{st}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* orchestration feed */}
          <section className="border-t border-white/[0.06] bg-[#0a0d13] p-4 lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-[12px] font-medium text-white"><i className="uc-sync h-2 w-2 rounded-full" style={{ background: v.hue }} />AI orchestration</p>
              <p className="font-mono text-[10.5px] text-slate-400">rules · agents · approvals</p>
            </div>
            <ol className="mt-4 space-y-2.5">
              {v.feed.map(([tool, text], i) => {
                if (i >= shown) return <li key={tool + i} className="h-[3.6rem] rounded-lg border border-dashed border-white/[0.05]" />;
                const gate = i === v.gate;
                return (
                  <li key={tool + i} className="uc-in rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5">
                    <div className="flex items-start gap-2.5">
                      <Mono name={tool} hue={v.hue} />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center justify-between gap-2 text-[10.5px] text-slate-400"><span>{tool}</span><span className="font-mono">{gate && !approved ? "waiting" : "done"}</span></p>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-slate-200">{text}</p>
                        {gate && (
                          approved
                            ? <p className="mt-2 text-[11px] text-slate-400">Approved by {v.approver.toLowerCase()} · logged</p>
                            : <p className="mt-2 flex items-center gap-2"><span className="uc-gate rounded-md px-2 py-1 text-[11px] font-medium text-[#0a0d14]" style={{ background: v.hue }}>Approve</span><span className="text-[11px] text-slate-400">needs the {v.approver.toLowerCase()}</span></p>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        {/* data layer */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] bg-[#0d1119] px-4 py-2.5 font-mono text-[10.5px] text-slate-400">
          <span className="text-slate-300">One database</span>
          <span>every client, task and document in one place</span>
          <span className="ml-auto hidden sm:inline">audit log on · role-based access · your cloud</span>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 text-[13px] leading-relaxed text-slate-400">
          Illustrative interface with sample data ({v.tab}). Clients, work, documents and billing share one database, and an AI orchestration layer works across the tools already in use, asking a person to approve before anything goes out.
        </figcaption>
      )}
    </figure>
  );
}
