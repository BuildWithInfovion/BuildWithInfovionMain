// One chart per solution blueprint, drawn with visx (Airbnb, MIT). Each chart is the view that
// system's own users would check first: messages by hour and day for the clinic's front desk, the
// invoice funnel for accounts, tonnes dispatched at the weighbridge, beds occupied by ward, the
// support agent's resolution rate by topic, and bookings by lead source. Sample data from each
// blueprint (Data/showcase.js). Hover or focus a mark to read it in the line under the chart.
import React, { useState } from "react";
import { scaleBand, scaleLinear } from "@visx/scale";
import { Group } from "@visx/group";
import { Bar } from "@visx/shape";
import { AxisBottom, AxisLeft } from "@visx/axis";
import { HeatmapRect } from "@visx/heatmap";

const VW = 560, VH = 248;
const INK = "#F8FAFC", MUTED = "#94A3B8", LINE = "rgba(255,255,255,.1)", ACC = "#3B82F6", SOFT = "#1E3A5F", WARN = "#FBBF24";
const tickLabel = () => ({ fill: MUTED, fontSize: 10, fontFamily: "JetBrains Mono, monospace", textAnchor: "middle" });
const tickLabelLeft = () => ({ fill: MUTED, fontSize: 10, fontFamily: "JetBrains Mono, monospace", textAnchor: "end", dx: -4, dy: 3 });

function Frame({ label, read, idle, children }) {
  return (
    <figure className="m-0">
      <div className="aspect-[560/248] w-full">
        <svg viewBox={`0 0 ${VW} ${VH}`} className="h-full w-full overflow-visible" role="img" aria-label={label}>{children}</svg>
      </div>
      <figcaption className="mt-2 min-h-[1.25rem] font-mono text-[11.5px] text-muted" aria-live="polite">{read || idle}</figcaption>
    </figure>
  );
}

// ── 01 Clinic: messages by hour and weekday ────────────────────────────────
const HOURS = Array.from({ length: 15 }, (_, i) => 8 + i);
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_F = [1, 0.95, 0.92, 1.04, 1.1, 1.24, 0.62];
function hourly(src) {
  const pts = src.labels.map((l, i) => [Number(l), src.values[i]]);
  return HOURS.map((h) => {
    const j = pts.findIndex(([x]) => x >= h);
    if (j <= 0) return pts[0][1];
    const [x0, y0] = pts[j - 1], [x1, y1] = pts[j];
    return y0 + ((y1 - y0) * (h - x0)) / (x1 - x0);
  });
}
function Heatmap({ chart }) {
  const [hover, setHover] = useState(null);
  const base = hourly(chart);
  const data = HOURS.map((h, c) => ({ bin: c, bins: DAYS.map((_, r) => ({ bin: r, count: Math.round((base[c] * DAY_F[r]) / 4) })) }));
  const max = Math.max(...data.flatMap((d) => d.bins.map((b) => b.count)));
  const m = { l: 40, r: 8, t: 20, b: 26 };
  const bw = (VW - m.l - m.r) / HOURS.length, bh = (VH - m.t - m.b) / DAYS.length;
  const x = scaleLinear({ domain: [0, HOURS.length], range: [0, VW - m.l - m.r] });
  const y = scaleLinear({ domain: [0, DAYS.length], range: [0, VH - m.t - m.b] });
  const color = scaleLinear({ domain: [0, max], range: ["#111827", "#3B82F6"] });
  const close = x(12); // the front desk closes at 20:00
  return (
    <Frame label="Heatmap of WhatsApp messages to the clinic by hour and weekday, busiest on Saturday evenings" idle="41% of messages arrive after the front desk closes at 20:00"
      read={hover && `${DAYS[hover.r]} ${String(HOURS[hover.c]).padStart(2, "0")}:00 · ${hover.n} messages`}>
      <Group left={m.l} top={m.t}>
        <HeatmapRect data={data} xScale={(d) => x(d)} yScale={(d) => y(d)} colorScale={color} binWidth={bw} binHeight={bh} gap={2}>
          {(cells) => cells.map((col) => col.map((b) => (
            <rect key={`${b.column}-${b.row}`} x={b.x} y={b.y} width={b.width} height={b.height} fill={b.color} rx="1"
              stroke={hover && hover.c === b.column && hover.r === b.row ? INK : "none"} strokeWidth="1.5" tabIndex={-1}
              onMouseEnter={() => setHover({ c: b.column, r: b.row, n: b.count })} onMouseLeave={() => setHover(null)} />
          )))}
        </HeatmapRect>
        <line x1={close} x2={close} y1={-16} y2={VH - m.t - m.b + 4} stroke={INK} strokeDasharray="3 3" />
        <text x={close + 5} y={-8} fontSize="10" fontFamily="JetBrains Mono, monospace" fill={INK}>desk closes</text>
        {DAYS.map((d, r) => <text key={d} x={-8} y={y(r) + bh / 2 + 3} textAnchor="end" fontSize="10" fontFamily="JetBrains Mono, monospace" fill={MUTED}>{d}</text>)}
        {HOURS.filter((_, i) => i % 2 === 0).map((h) => <text key={h} x={x(h - 8) + bw / 2} y={VH - m.t - m.b + 16} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill={MUTED}>{h}</text>)}
      </Group>
    </Frame>
  );
}

// ── 02 Accounts payable: the invoice funnel ───────────────────────────────
const FUNNEL = [["Received", 2846], ["Read by AI", 2846], ["Passed all checks", 2251], ["Approved", 2232], ["Posted to Tally", 2220]];
function Funnel() {
  const [hover, setHover] = useState(null);
  const m = { l: 128, r: 70, t: 8, b: 8 };
  const y = scaleBand({ domain: FUNNEL.map(([s]) => s), range: [m.t, VH - m.b], padding: 0.28 });
  const w = scaleLinear({ domain: [0, FUNNEL[0][1]], range: [0, VW - m.l - m.r] });
  const mid = m.l + (VW - m.l - m.r) / 2;
  return (
    <Frame label="Funnel of 2,846 supplier invoices this month: 2,251 passed every automatic check and 2,220 were posted to Tally"
      idle="595 failed a check and went to a person; 41 are in the exception queue now"
      read={hover !== null && `${FUNNEL[hover][0]} · ${FUNNEL[hover][1].toLocaleString("en-IN")} · ${((FUNNEL[hover][1] / FUNNEL[0][1]) * 100).toFixed(1)}% of received`}>
      {FUNNEL.map(([s, v], i) => {
        const bw = w(v);
        return (
          <g key={s} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <text x={m.l - 12} y={y(s) + y.bandwidth() / 2 + 4} textAnchor="end" fontSize="11.5" fill={INK}>{s}</text>
            <Bar x={mid - bw / 2} y={y(s)} width={bw} height={y.bandwidth()} fill={i === FUNNEL.length - 1 ? ACC : hover === i ? "#2B5C99" : SOFT} />
            <text x={VW - m.r + 10} y={y(s) + y.bandwidth() / 2 + 4} fontSize="11" fontFamily="JetBrains Mono, monospace" fill={INK}>{v.toLocaleString("en-IN")}</text>
          </g>
        );
      })}
    </Frame>
  );
}

// ── 03 Crusher: tonnes dispatched by material ─────────────────────────────
function Columns({ chart, unit = "t", idle, label }) {
  const [hover, setHover] = useState(null);
  const m = { l: 40, r: 8, t: 10, b: 28 };
  const x = scaleBand({ domain: chart.labels, range: [m.l, VW - m.r], padding: 0.32 });
  const y = scaleLinear({ domain: [0, Math.max(...chart.values) * 1.12], range: [VH - m.b, m.t], nice: true });
  return (
    <Frame label={label} idle={idle} read={hover !== null && `${chart.labels[hover]} · ${chart.values[hover].toLocaleString("en-IN")} ${unit}`}>
      {y.ticks(4).map((t) => <line key={t} x1={m.l} x2={VW - m.r} y1={y(t)} y2={y(t)} stroke={LINE} />)}
      {chart.labels.map((l, i) => {
        const v = chart.values[i], top = y(v);
        return (
          <Bar key={l} x={x(l)} y={top} width={x.bandwidth()} height={VH - m.b - top} fill={hover === i ? ACC : i === chart.values.indexOf(Math.max(...chart.values)) ? "#2F6DC0" : SOFT}
            onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} />
        );
      })}
      <AxisLeft left={m.l} scale={y} numTicks={4} hideAxisLine hideTicks tickLabelProps={tickLabelLeft} />
      <AxisBottom top={VH - m.b} scale={x} stroke={INK} hideTicks tickLabelProps={tickLabel} />
    </Frame>
  );
}

// ── 04 Hospital: beds by ward ─────────────────────────────────────────────
const WARDS = [["General", 40, 36, 3], ["ICU", 12, 11, 1], ["Maternity", 18, 14, 1], ["Paediatrics", 14, 10, 0], ["Private", 16, 13, 1]];
function Beds() {
  const [hover, setHover] = useState(null);
  const cell = 15, gap = 3, left = 92, perRow = 25;
  let row = 0;
  const rows = WARDS.map(([ward, beds, occ, due]) => {
    const lines = Math.ceil(beds / perRow);
    const start = row;
    row += lines;
    return { ward, beds, occ, due, start, lines };
  });
  return (
    <Frame label="Bed occupancy by ward: 84 of 100 beds occupied, 6 discharges due today" idle="84 of 100 beds occupied · 6 discharges due today"
      read={hover && `${hover.ward}-${String(hover.n).padStart(2, "0")} · ${hover.s}`}>
      {rows.map(({ ward, beds, occ, due, start }) => (
        <Group key={ward} top={10 + start * (cell + gap) + rows.findIndex((r) => r.ward === ward) * 10}>
          <text x={left - 12} y={cell - 3} textAnchor="end" fontSize="11.5" fill={INK}>{ward}</text>
          {Array.from({ length: beds }, (_, i) => {
            const s = i < occ - due ? "occupied" : i < occ ? "occupied · discharge due" : "free";
            const fill = s === "free" ? "#0E1015" : s === "occupied" ? ACC : "#F59E0B";
            return (
              <rect key={i} x={left + (i % perRow) * (cell + gap)} y={Math.floor(i / perRow) * (cell + gap)} width={cell} height={cell} rx="1.5"
                fill={fill} stroke={hover && hover.ward === ward && hover.n === i + 1 ? INK : s === "free" ? "#475569" : "none"}
                onMouseEnter={() => setHover({ ward, n: i + 1, s })} onMouseLeave={() => setHover(null)} />
            );
          })}
          <text x={left + perRow * (cell + gap) + 4} y={cell - 3} fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill={MUTED}>{occ}/{beds}</text>
        </Group>
      ))}
      <g transform={`translate(${left}, ${VH - 10})`} fontSize="10" fontFamily="JetBrains Mono, monospace" fill={MUTED}>
        <rect width="9" height="9" y="-8" fill={ACC} /><text x="14">occupied</text>
        <rect x="90" width="9" height="9" y="-8" fill="#F59E0B" /><text x="104">discharge due</text>
        <rect x="210" width="9" height="9" y="-8" fill="#0E1015" stroke="#475569" /><text x="224">free</text>
      </g>
    </Frame>
  );
}

// ── 05 / 06: horizontal bars (resolution by topic, bookings by source) ─────
function HBars({ chart, target, unit, idle, label, flag }) {
  const [hover, setHover] = useState(null);
  const m = { l: 150, r: 46, t: 8, b: 22 };
  const y = scaleBand({ domain: chart.labels, range: [m.t, VH - m.b], padding: 0.3 });
  const max = target ? 100 : Math.max(...chart.values) * 1.1;
  const x = scaleLinear({ domain: [0, max], range: [m.l, VW - m.r] });
  return (
    <Frame label={label} idle={idle} read={hover !== null && `${chart.labels[hover]} · ${chart.values[hover]}${unit}`}>
      {chart.labels.map((l, i) => {
        const v = chart.values[i];
        const below = target && v < target;
        return (
          <g key={l} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <text x={m.l - 10} y={y(l) + y.bandwidth() / 2 + 4} textAnchor="end" fontSize="11.5" fill={INK}>{l}</text>
            <Bar x={m.l} y={y(l)} width={x(v) - m.l} height={y.bandwidth()} fill={hover === i ? ACC : below || l === flag ? WARN : SOFT} opacity={below || l === flag ? 0.85 : 1} />
            <text x={x(v) + 6} y={y(l) + y.bandwidth() / 2 + 4} fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill={INK}>{v}{unit}</text>
          </g>
        );
      })}
      {target && (
        <g>
          <line x1={x(target)} x2={x(target)} y1={m.t - 4} y2={VH - m.b + 2} stroke={INK} strokeDasharray="3 3" />
          <text x={x(target)} y={VH - 6} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill={INK}>target {target}%</text>
        </g>
      )}
    </Frame>
  );
}

export default function BlueprintChart({ p }) {
  const c = p.mock.chart;
  switch (p.slug) {
    case "ai-whatsapp-assistant-for-clinics": return <Heatmap chart={c} />;
    case "ai-invoice-processing-tally": return <Funnel />;
    case "stone-crusher-erp-software": return <Columns chart={c} label="Tonnes dispatched today by material: 20 mm aggregate leads with 520 tonnes" idle={c.note} />;
    case "hospital-management-system": return <Beds />;
    case "ai-customer-support-agent-saas": return <HBars chart={c} target={60} unit="%" label="Share of conversations resolved by the AI agent, by topic, against a 60% target" idle={c.note} />;
    case "real-estate-crm-ai-lead-management": return <HBars chart={c} unit=" bookings" flag="MagicBricks" label="Site-visit bookings by lead source this quarter; channel partners lead with 16" idle={c.note} />;
    default: return <Columns chart={c} label={c.title} idle={c.note} />;
  }
}
