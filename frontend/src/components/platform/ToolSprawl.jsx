// "Today" versus "with one platform". Today: the tools a business runs on, scattered, with an
// arrow for every place a person copies data from one to another. With one platform: the same
// tools dock as connectors under one database, a workflow engine and an AI orchestration layer,
// with the screens people use on top. The change plays once when the picture comes into view,
// and the two buttons switch between the states at any time.
import React, { useEffect, useRef, useState } from "react";

// [key, name, what it holds, short name once docked as a connector]
const TOOLS = [
  ["xls", "Excel trackers", "spreadsheets", "Excel"],
  ["mail", "Gmail / Outlook", "email", "Email"],
  ["wa", "WhatsApp", "chat", "WhatsApp"],
  ["drive", "Google Drive", "files", "Drive"],
  ["acct", "Xero · Tally · QuickBooks", "accounts", "Accounts"],
  ["cal", "Calendar", "deadlines", "Calendar"],
  ["sign", "E-signature", "documents", "E-sign"],
  ["pay", "Payments", "billing", "Payments"],
  ["crm", "Client list", "contacts", "Clients"],
];

// [x%, y%, rotation] of each card's centre
const BEFORE = {
  wide: { xls: [15, 20, -6], mail: [43, 13, 4], wa: [73, 17, -3], drive: [88, 45, 5], acct: [60, 46, -4], cal: [26, 52, 3], sign: [12, 82, -5], pay: [45, 80, 6], crm: [79, 80, -2] },
  narrow: { xls: [26, 8, -6], mail: [74, 14, 4], wa: [30, 25, -3], drive: [72, 34, 5], acct: [32, 45, -4], cal: [74, 55, 3], sign: [27, 66, -5], pay: [70, 77, 6], crm: [32, 88, -2] },
};
const AFTER = {
  wide: Object.fromEntries(TOOLS.map(([k], i) => [k, [10 + i * 10, 89, 0]])),
  narrow: Object.fromEntries(TOOLS.map(([k], i) => [k, [19 + (i % 3) * 31, 74 + Math.floor(i / 3) * 9, 0]])),
};
const LINKS = [["mail", "xls", "copy"], ["wa", "xls", "re-type"], ["drive", "acct", "download, upload"], ["xls", "acct", "re-key"], ["cal", "xls", "check"], ["sign", "xls", "log"], ["pay", "acct", "reconcile"], ["crm", "mail", "look up"], ["wa", "drive", "save"]];
const SCREENS = ["Staff web app", "Client portal", "Mobile app", "WhatsApp & email"];
// Wires between the layers once unified: [x1, y1, x2, y2] in % of the picture
const WIRES = {
  wide: [
    ...[20, 40, 60, 80].map((x) => [x, 11.5, x, 21]),
    ...[30, 50, 70].map((x) => [x, 40, x, 45]),
    ...[30, 50, 70].map((x) => [x, 56, x, 60]),
    ...TOOLS.map((_, i) => [10 + i * 10, 71, 10 + i * 10, 85]),
  ],
  narrow: [
    ...[29, 71].map((x) => [x, 15.5, x, 19]),
    ...[30, 50, 70].map((x) => [x, 36, x, 39]),
    ...[30, 50, 70].map((x) => [x, 49, x, 52]),
    ...[19, 50, 81].map((x) => [x, 62, x, 70.5]),
  ],
};

function useWide() {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

export default function ToolSprawl({ className = "" }) {
  const wide = useWide();
  const size = wide ? "wide" : "narrow";
  const [unified, setUnified] = useState(false);
  const touched = useRef(false);
  const [live, setLive] = useState(false);
  const ref = useRef(null);

  // Unify once, a moment after the picture is well in view (unless the visitor already chose).
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setUnified(true); return undefined; }
    let t = 0;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { t = setTimeout(() => { if (!touched.current) setUnified(true); }, 1600); io.disconnect(); }
    }, { threshold: 0.55 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pos = (unified ? AFTER : BEFORE)[size];
  const pick = (u) => { touched.current = true; setUnified(u); };

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Show the business before or after one platform">
        {[[false, "Today: scattered tools"], [true, "With one platform"]].map(([u, label]) => (
          <button key={label} type="button" aria-pressed={unified === u} onClick={() => pick(u)}
            className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${unified === u ? "border-white/30 bg-white/[0.08] text-white" : "border-white/10 text-slate-400 hover:text-slate-200"}`}>{label}</button>
        ))}
      </div>

      <div ref={ref} aria-hidden="true" data-dark="" className={`ts relative mt-5 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080b11] ${wide ? "aspect-[1000/620]" : "aspect-[380/780]"}`} data-unified={unified ? "" : undefined} data-live={live ? "" : undefined}>
        <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(rgba(148,163,184,.12) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />

        {/* copy-paste arrows (today) */}
        <svg className="ts-links absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {LINKS.map(([a, b]) => {
            const [x1, y1] = BEFORE[size][a]; const [x2, y2] = BEFORE[size][b];
            return <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fb7185" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" className="ts-ant" />;
          })}
        </svg>
        {LINKS.map(([a, b, word]) => {
          const [x1, y1] = BEFORE[size][a]; const [x2, y2] = BEFORE[size][b];
          return <span key={"w" + a + b} className="ts-word absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-[#080b11] px-1.5 py-0.5 font-mono text-[10px] text-rose-300/90" style={{ left: `${(x1 + x2) / 2}%`, top: `${(y1 + y2) / 2}%` }}>{word}</span>;
        })}

        {/* wires between the layers (with one platform) */}
        <svg className="ts-wires absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {WIRES[size].map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#7dd3fc" strokeOpacity=".45" strokeWidth="1" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" className="ts-flow" />)}
        </svg>

        {/* the platform (with one platform) */}
        <div className="ts-stack pointer-events-none absolute inset-0">
          {SCREENS.map((s, i) => (
            <span key={s} className="ts-layer absolute -translate-x-1/2 rounded-lg border border-white/15 bg-white/[0.04] px-2 py-2 text-center text-[11px] font-medium text-slate-100 sm:text-[12.5px]"
              style={wide ? { left: `${20 + i * 20}%`, top: "5%", width: "17%", "--d": `${i * 60}ms` } : { left: `${29 + (i % 2) * 42}%`, top: `${3 + Math.floor(i / 2) * 7.5}%`, width: "38%", "--d": `${i * 60}ms` }}>{s}</span>
          ))}
          <div className="ts-layer ts-orch absolute overflow-hidden rounded-xl border border-teal-300/35 bg-teal-300/[0.06]" style={wide ? { left: "6%", right: "6%", top: "21%", height: "19%", "--d": "240ms" } : { left: "6%", right: "6%", top: "19%", height: "17%", "--d": "240ms" }}>
            <i className="ts-pulse" /><i className="ts-pulse" style={{ animationDelay: "-1.3s" }} /><i className="ts-pulse" style={{ animationDelay: "-2.6s" }} />
            <div className="relative flex h-full flex-col items-center justify-center gap-2 px-3">
              <p className="font-display text-[13px] font-semibold text-white sm:text-[15px]">AI orchestration layer</p>
              <p className="flex flex-wrap justify-center gap-1.5">{["Agents", "Rules", "Approvals", "Audit log"].map((c) => <span key={c} className="rounded bg-teal-300/15 px-1.5 py-0.5 font-mono text-[10px] text-teal-100 sm:text-[11px]">{c}</span>)}</p>
            </div>
          </div>
          <div className="ts-layer absolute flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.035] px-3 text-center text-[11.5px] text-slate-200 sm:text-[13px]" style={wide ? { left: "6%", right: "6%", top: "45%", height: "11%", "--d": "320ms" } : { left: "6%", right: "6%", top: "39%", height: "10%", "--d": "320ms" }}>
            <span><b className="font-semibold text-white">Workflow engine</b> · onboarding, recurring work, billing, reminders</span>
          </div>
          <div className="ts-layer absolute flex items-center justify-center rounded-xl border border-sky-300/30 bg-sky-300/[0.06] px-3 text-center text-[11.5px] text-slate-200 sm:text-[13px]" style={wide ? { left: "6%", right: "6%", top: "60%", height: "11%", "--d": "400ms" } : { left: "6%", right: "6%", top: "52%", height: "10%", "--d": "400ms" }}>
            <span><b className="font-semibold text-white">One database</b> · clients, work, documents, money</span>
          </div>
          <p className="ts-layer absolute w-full text-center font-mono text-[10px] text-slate-400 sm:text-[11px]" style={{ top: wide ? "76%" : "65.5%", "--d": "460ms" }}><span className="bg-[#080b11] px-2">connectors to the tools you keep</span></p>
        </div>

        {/* the tools themselves */}
        {TOOLS.map(([k, name, kind, short], i) => {
          const [x, y, r] = pos[k];
          return (
            <span key={k} className="ts-card absolute flex flex-col items-center justify-center rounded-lg border border-white/15 bg-[#11151e] px-1.5 py-1.5 text-center shadow-[0_10px_30px_-12px_rgba(0,0,0,.8)]"
              style={{ left: `${x}%`, top: `${y}%`, width: wide ? (unified ? "9.2%" : "15%") : (unified ? "28%" : "40%"), transform: `translate(-50%,-50%) rotate(${r}deg)`, transitionDelay: `${i * 45}ms` }}>
              <span className="block w-full truncate text-[10.5px] font-medium text-white sm:text-[12px]">{unified ? short : name}</span>
              <span className="block font-mono text-[9.5px] text-slate-400 sm:text-[10px]">{kind}</span>
            </span>
          );
        })}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-slate-400">
        {unified
          ? "With one platform, the same tools connect underneath. Data is entered once, workflows move it on, and the AI layer does the routine steps, asking a person to approve anything that matters."
          : "Today, every arrow is a person copying data from one tool to another: re-typing, downloading and uploading, checking one list against another."}
      </p>
    </div>
  );
}
