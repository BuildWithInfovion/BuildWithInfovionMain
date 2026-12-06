// "One platform instead of a dozen tools": the home page's one dark section. The prerendered page
// carries a static drawing of the diagram plus the explanation in text; in the browser, once the
// section is near the screen, the interactive React Flow canvas replaces the drawing (loaded as
// its own file, so the rest of the page never waits for it).
import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "motion/react";
import { TOOLS, LAYERS, layout, HANDOFFS, PIPES, ORCH_CHIPS, W, H } from "./platformGraph";

const Canvas = lazy(() => import("./PlatformFlowCanvas"));
const ease = [0.215, 0.61, 0.355, 1];

const centre = (p) => [p.x + p.w / 2, p.y + p.h / 2];

// Plain drawing of either state, used before the canvas loads and without JavaScript
function StaticDiagram({ unified }) {
  const pos = layout(unified);
  const pct = (v, d) => `${(v / d) * 100}%`;
  return (
    <div className="absolute inset-0">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        {(unified ? PIPES : HANDOFFS).map(([a, b]) => {
          const [x1, y1] = centre(pos[a]); const [x2, y2] = centre(pos[b]);
          return <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} stroke={unified ? "#7CC4FF" : "#FB7185"} strokeOpacity={unified ? 0.5 : 0.7} strokeWidth="1.25" strokeDasharray="4 5" />;
        })}
      </svg>
      {unified && LAYERS.map(([id, name, kind, sub]) => (
        <div key={id} className={`absolute flex items-center justify-center gap-3 border bg-[#0F172A] px-3 text-center text-[12.5px] text-[#CBD5E1] ${kind === "orch" ? "flex-col border-[#7CC4FF]" : "border-[rgba(255,255,255,.18)]"}`}
          style={{ left: pct(pos[id].x, W), top: pct(pos[id].y, H), width: pct(pos[id].w, W), height: pct(pos[id].h, H) }}>
          <b className="font-semibold text-[#fff]">{name}</b>
          {kind === "orch" && <span className="font-mono text-[10.5px] text-[#BFE0FF]">{ORCH_CHIPS.join(" · ")}</span>}
          {sub && <span className="hidden font-mono text-[11px] text-[#8792A3] md:inline">{sub}</span>}
        </div>
      ))}
      {TOOLS.map(([id, name, short, kind]) => (
        <div key={id} className="absolute flex flex-col justify-center border border-[rgba(255,255,255,.16)] bg-[#0F172A] px-2.5 text-[12px] font-medium text-[#F1F5F9]"
          style={{ left: pct(pos[id].x, W), top: pct(pos[id].y, H), width: pct(pos[id].w, W), height: pct(pos[id].h, H) }}>
          <span className="truncate">{unified ? short : name}</span>
          {!unified && <span className="font-mono text-[10px] text-[#8792A3]">{kind}</span>}
        </div>
      ))}
    </div>
  );
}

export default function PlatformFlow() {
  const [unified, setUnified] = useState(false);
  const [near, setNear] = useState(false);
  const [wide, setWide] = useState(true);
  const touched = useRef(false);
  const box = useRef(null);

  // Load the canvas when the section approaches; switch to "one platform" once, a moment after
  // the picture is well in view, unless the visitor has already chosen
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const mq = window.matchMedia("(min-width: 768px)");
    setWide(mq.matches);
    const onMq = () => setWide(mq.matches);
    mq.addEventListener("change", onMq);
    let t = 0;
    const loadIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); loadIo.disconnect(); } }, { rootMargin: "600px 0px" });
    const viewIo = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { t = setTimeout(() => { if (!touched.current) setUnified(true); }, 1800); viewIo.disconnect(); }
    }, { threshold: 0.6 });
    loadIo.observe(el);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) viewIo.observe(el);
    return () => { loadIo.disconnect(); viewIo.disconnect(); clearTimeout(t); mq.removeEventListener("change", onMq); };
  }, []);

  const pick = (u) => { touched.current = true; setUnified(u); };

  return (
    <section id="platforms" data-dark="" className="arch-sec is-dark scroll-mt-24 bg-[#0B1120] py-24 text-[#A3ADBD] sm:py-28" data-rv="">
      <div className="arch-wrap">
        <div className="arch-grid items-end gap-y-5">
          <div className="col-span-12 lg:col-span-7">
            <p className="idx">03 — Unified platforms</p>
            <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F6F8] sm:text-5xl">One platform instead of a dozen tools</h2>
          </div>
          <p className="col-span-12 text-[15px] leading-relaxed lg:col-span-5">
            Founders, agencies, accounting firms, clinics and manufacturers in India and abroad ask for the same thing: clients, work, documents and billing
            in one place, connected to the tools they keep, with AI doing the routine steps and a person approving what matters.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex border border-[rgba(255,255,255,.14)] p-1" role="group" aria-label="Show the business before or after one platform">
            {[[false, "Today: scattered tools"], [true, "With one platform"]].map(([u, label]) => (
              <button key={label} type="button" aria-pressed={unified === u} onClick={() => pick(u)}
                className={`relative px-4 py-2 text-[13px] font-medium transition-colors ${unified === u ? "text-[#0B1120]" : "text-[#A3ADBD] hover:text-[#fff]"}`}>
                {unified === u && <Motion.span layoutId="pf-toggle" transition={{ duration: 0.3, ease }} className="absolute inset-0 bg-[#F4F6F8]" aria-hidden="true" />}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
          <p className="font-mono text-[11.5px] text-[#8792A3]">{unified ? `${PIPES.length} automated pipelines · 0 manual hand-offs` : `${HANDOFFS.length} manual hand-offs · each one a person copying data`}</p>
        </div>

        <div ref={box} className="relative mt-5 w-full border border-[rgba(255,255,255,.1)] bg-[#0B1120]" style={{ aspectRatio: wide ? `${W} / ${H}` : "4 / 5" }}>
          <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgba(148,163,184,.16) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          {wide ? (
            near ? (
              <Suspense fallback={<StaticDiagram unified={unified} />}>
                <div className="absolute inset-0"><Canvas unified={unified} /></div>
              </Suspense>
            ) : <StaticDiagram unified={unified} />
          ) : (
            // Phones: the same idea as a vertical list, readable without zooming
            <div className="absolute inset-0 overflow-hidden p-4">
              {unified ? (
                <div className="flex h-full flex-col gap-2 text-[12.5px]">
                  <div className="grid grid-cols-2 gap-2">{LAYERS.slice(0, 4).map(([id, n]) => <span key={id} className="border border-[rgba(255,255,255,.18)] px-2 py-2 text-center text-[#F1F5F9]">{n}</span>)}</div>
                  <div className="border border-[#7CC4FF] px-3 py-3 text-center"><b className="text-[#fff]">AI orchestration layer</b><p className="mt-1 font-mono text-[10.5px] text-[#BFE0FF]">{ORCH_CHIPS.join(" · ")}</p></div>
                  <div className="border border-[rgba(255,255,255,.18)] px-3 py-2.5 text-center text-[#F1F5F9]">Workflow engine</div>
                  <div className="border border-[rgba(124,196,255,.5)] px-3 py-2.5 text-center text-[#F1F5F9]">One database</div>
                  <div className="mt-auto grid grid-cols-3 gap-2">{TOOLS.map(([id, , short]) => <span key={id} className="border border-[rgba(124,196,255,.3)] px-1 py-2 text-center text-[11.5px] text-[#E2E8F0]">{short}</span>)}</div>
                </div>
              ) : (
                <ul className="grid h-full grid-cols-2 content-center gap-2">
                  {TOOLS.map(([id, name, , kind], i) => (
                    <li key={id} className="border border-[rgba(255,255,255,.16)] px-2.5 py-2" style={{ transform: `rotate(${[-3, 2, -1, 3, -2, 1, -3, 2, 0][i]}deg)` }}>
                      <span className="block text-[12px] text-[#F1F5F9]">{name}</span><span className="font-mono text-[10px] text-[#FDA4AF]">{kind} · copied by hand</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
        <p className="mt-4 max-w-3xl text-[14px] leading-relaxed">
          {unified
            ? "With one platform, the same tools connect underneath. Data is entered once, workflows move it on, and the AI layer does the routine steps, asking a person to approve anything that matters."
            : "Today, every arrow is a person copying data from one tool to another: re-typing, downloading and uploading, checking one list against another."}
        </p>
        <p className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
          {[["/ai-process-automation", "AI process automation for founders"], ["/unified-business-platform", "How a unified platform works"], ["/practice-management-software-for-accounting-firms", "Platforms for accounting and CA firms"], ["/blog/ai-orchestration-layer-explained", "What an AI orchestration layer is"]].map(([to, t]) => (
            <Link key={to} to={to} className="text-[14px] font-medium text-[#F4F6F8] underline decoration-[rgba(255,255,255,.3)] underline-offset-4 transition-colors hover:decoration-[#fff]">{t}</Link>
          ))}
        </p>
      </div>
    </section>
  );
}
