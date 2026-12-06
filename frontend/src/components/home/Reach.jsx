// Where we work with clients: a dotted world map with lines drawn from Pune to each region we
// serve, drawn as a plate on the light page. Adapted from the "World Map" component by Aceternity
// (21st.dev/manuarora700/world-map). The dots are a static SVG generated once with the dotted-map
// package (public/brand/world-dots-ink.svg), and the city positions below come from the same
// projection, so nothing is computed in the browser.
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "motion/react";

const PUNE = [143, 49.36];
const PLACES = [
  ["Dubai", "United Arab Emirates", "Asia/Dubai", "/offshore-software-development-dubai-uae", [131.5, 45.03], [1.5, 3.4, "start"]],
  ["Riyadh", "Saudi Arabia", "Asia/Riyadh", "/offshore-software-development-saudi-arabia", [126.5, 45.03], [-1.5, 3.4, "end"]],
  ["London", "United Kingdom", "Europe/London", "/offshore-software-development-uk", [99, 25.11], [-1.4, -1.5, "end"]],
  ["Berlin", "Europe", "Europe/Berlin", "/offshore-software-development-europe", [106.5, 24.25], [1.4, -1.5, "start"]],
  ["New York", "United States", "America/New_York", "/offshore-software-development-usa", [55, 33.77], [1.5, 3.4, "start"]],
  ["Toronto", "Canada", "America/Toronto", "/offshore-software-development-canada", [52, 32.04], [-1.4, -1.5, "end"]],
  ["Sydney", "Australia", "Australia/Sydney", "/offshore-software-development-australia", [188.5, 81.41], [0, -1.9, "middle"]],
];
const arc = ([x1, y1], [x2, y2]) => `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - Math.abs(x2 - x1) * 0.22 - 4} ${x2} ${y2}`;

export default function Reach({ index = "07" }) {
  const reduce = useReducedMotion();
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const time = (tz) => (now ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(now) : "--:--");

  return (
    <section className="cv-auto arch-sec relative py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <div className="arch-grid items-end gap-y-4">
          <div className="col-span-12 lg:col-span-7">
            <p className="idx">{index} — Clients abroad</p>
            <h2 className="display mt-4 text-[2.1rem] leading-[1.05] sm:text-5xl">Built in Pune, delivered wherever you work</h2>
          </div>
          <p className="col-span-12 max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            We work remotely with businesses in these regions. Each has its own page with prices in local currency, working-hour overlap and contract terms.
          </p>
        </div>

        <div className="mt-12 border border-line bg-[#fff] p-4 sm:p-6">
          <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-[11px] text-faint">
            <span>Delivery regions · from Pune, IST (UTC+5:30)</span><span className="hidden sm:inline">7 regions · remote delivery</span>
          </div>
          <div className="relative mt-4 aspect-[198/100] w-full">
            <img src="/brand/world-dots-ink.svg" alt="" width="1980" height="1000" loading="lazy" decoding="async" className="pointer-events-none absolute inset-0 h-full w-full select-none" />
            <svg viewBox="0 0 198 100" className="absolute inset-0 h-full w-full" role="img" aria-label="World map with lines from Pune to Dubai, Riyadh, London, Berlin, New York, Toronto and Sydney">
              {PLACES.map(([city, , , , p, [dx, dy, anchor]], i) => (
                <g key={city}>
                  <Motion.path d={arc(PUNE, p)} fill="none" stroke="#0B66B8" strokeWidth=".32" strokeLinecap="round"
                    initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.2, delay: 0.08 * i, ease: [0.215, 0.61, 0.355, 1] }} />
                  <rect x={p[0] - 0.8} y={p[1] - 0.8} width="1.6" height="1.6" fill="#FAF9F6" stroke="#0B66B8" strokeWidth=".3" />
                  <text x={p[0] + dx} y={p[1] + dy} fill="#475569" fontSize="2.3" textAnchor={anchor} fontFamily="JetBrains Mono, monospace">{city}</text>
                </g>
              ))}
              <rect x={PUNE[0] - 1.2} y={PUNE[1] - 1.2} width="2.4" height="2.4" fill="#0F172A" />
              <text x={PUNE[0] + 2.4} y={PUNE[1] + 4.4} fill="#0F172A" fontSize="3" fontWeight="600">Pune</text>
            </svg>
          </div>
        </div>

        <ul className="mt-px grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          <li className="flex items-baseline justify-between gap-4 bg-[#FAF9F6] px-5 py-4">
            <span><span className="block text-[15px] font-medium text-ink">Pune</span><span className="text-[13.5px] text-muted">India, where we work</span></span>
            <span className="font-mono text-[13px] text-[#0B66B8]">{time("Asia/Kolkata")}</span>
          </li>
          {PLACES.map(([city, region, tz, to]) => (
            <li key={city}>
              <Link to={to} className="flex h-full items-baseline justify-between gap-4 bg-[#FAF9F6] px-5 py-4 transition-colors hover:bg-[#fff]">
                <span><span className="block text-[15px] font-medium text-ink">{city}</span><span className="text-[13.5px] text-muted">{region}</span></span>
                <span className="font-mono text-[13px] text-faint">{time(tz)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
