// The interactive version of the platform diagram, built on React Flow (@xyflow/react, MIT).
// Loaded only in the browser, once the section is near the screen. Switching state moves every
// tool to its new place (a short tween of node positions), swaps the hand-copying lines for the
// platform's pipelines, and the layers fade in. Nodes can be dragged; the page keeps scrolling
// normally over the canvas (no wheel zoom, no drag-to-pan).
import React, { useEffect, useRef, useState } from "react";
import { ReactFlow, Handle, Position, MarkerType, useNodesState, useEdgesState, useReactFlow, ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import { siGmail, siGoogledrive, siGooglecalendar, siQuickbooks, siRazorpay, siWhatsapp } from "simple-icons";

// Named imports only, so the bundle carries these six paths and not the whole icon set
const ICONS = { siGmail, siGoogledrive, siGooglecalendar, siQuickbooks, siRazorpay, siWhatsapp };
import { TOOLS, LAYERS, layout, HANDOFFS, PIPES, ORCH_CHIPS, W, H } from "./platformGraph";

const HANDLES = [["t", Position.Top], ["b", Position.Bottom], ["l", Position.Left], ["r", Position.Right]];
const Handles = () => HANDLES.flatMap(([id, p]) => [
  <Handle key={`s${id}`} id={`s${id}`} type="source" position={p} className="!h-1 !w-1 !min-h-0 !min-w-0 !border-0 !bg-transparent" isConnectable={false} />,
  <Handle key={`t${id}`} id={`t${id}`} type="target" position={p} className="!h-1 !w-1 !min-h-0 !min-w-0 !border-0 !bg-transparent" isConnectable={false} />,
]);

function Logo({ k }) {
  const icon = ICONS[k];
  if (icon) return <svg viewBox="0 0 24 24" className="h-4 w-4 flex-shrink-0" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>;
  return <span className="flex h-4 min-w-4 flex-shrink-0 items-center justify-center rounded-[2px] border border-current px-0.5 font-mono text-[7.5px] leading-none">{k}</span>;
}

function ToolNode({ data }) {
  return (
    <div className={`pf-tool flex h-full w-full items-center gap-2 border px-2.5 ${data.unified ? "flex-col justify-center gap-1 border-[rgba(124,196,255,.35)] text-center" : "border-[rgba(255,255,255,.16)]"}`}>
      <Handles />
      <span className="text-[#CBD5E1]"><Logo k={data.logo} /></span>
      <span className="min-w-0">
        <span className="block truncate text-[12px] font-medium leading-tight text-[#F1F5F9]">{data.unified ? data.short : data.name}</span>
        {!data.unified && <span className="block font-mono text-[10px] text-[#8792A3]">{data.kind}</span>}
      </span>
    </div>
  );
}

function LayerNode({ data }) {
  if (data.kind === "screen") return (
    <div className="pf-layer flex h-full w-full items-center justify-center border border-[rgba(255,255,255,.18)] text-[12.5px] font-medium text-[#F1F5F9]"><Handles />{data.name}</div>
  );
  if (data.kind === "orch") return (
    <div className="pf-layer pf-orch relative flex h-full w-full flex-col items-center justify-center gap-2.5 overflow-hidden border border-[#7CC4FF]">
      <Handles />
      <i className="pf-scan" aria-hidden="true" />
      <p className="text-[15px] font-semibold tracking-[-0.01em] text-[#fff]">{data.name}</p>
      <p className="flex flex-wrap justify-center gap-1.5">{ORCH_CHIPS.map((c) => <span key={c} className="border border-[rgba(124,196,255,.35)] px-1.5 py-0.5 font-mono text-[10.5px] text-[#BFE0FF]">{c}</span>)}</p>
    </div>
  );
  return (
    <div className={`pf-layer flex h-full w-full items-center justify-center gap-3 border px-4 text-[13px] text-[#CBD5E1] ${data.id === "db" ? "border-[rgba(124,196,255,.5)]" : "border-[rgba(255,255,255,.18)]"}`}>
      <Handles /><b className="font-semibold text-[#fff]">{data.name}</b><span className="font-mono text-[11px] text-[#8792A3]">{data.sub}</span>
    </div>
  );
}

const nodeTypes = { tool: ToolNode, layer: LayerNode };

function buildNodes(unified, pos) {
  const tools = TOOLS.map(([id, name, short, kind, logo]) => ({
    id, type: "tool", position: { x: pos[id].x, y: pos[id].y }, width: pos[id].w, height: pos[id].h,
    style: { width: pos[id].w, height: pos[id].h }, data: { name, short, kind, logo, unified }, draggable: true,
  }));
  const layers = unified ? LAYERS.map(([id, name, kind, sub]) => ({
    id, type: "layer", position: { x: pos[id].x, y: pos[id].y }, width: pos[id].w, height: pos[id].h,
    style: { width: pos[id].w, height: pos[id].h }, data: { id, name, kind, sub }, draggable: id.startsWith("screen"),
  })) : [];
  return [...layers, ...tools];
}

const side = (a, b) => {
  const dx = (b.x + b.w / 2) - (a.x + a.w / 2), dy = (b.y + b.h / 2) - (a.y + a.h / 2);
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? ["r", "l"] : ["l", "r"];
  return dy > 0 ? ["b", "t"] : ["t", "b"];
};

function buildEdges(unified, pos) {
  if (!unified) return HANDOFFS.map(([a, b, word]) => {
    const [s, t] = side(pos[a], pos[b]);
    return {
      id: `h-${a}-${b}`, source: a, target: b, sourceHandle: `s${s}`, targetHandle: `t${t}`, type: "straight", label: word,
      style: { stroke: "#FB7185", strokeWidth: 1.25, strokeDasharray: "4 5" },
      labelStyle: { fill: "#FDA4AF", fontFamily: "JetBrains Mono, monospace", fontSize: 10 },
      labelBgStyle: { fill: "#0E1015" }, labelBgPadding: [4, 2],
      markerEnd: { type: MarkerType.ArrowClosed, color: "#FB7185", width: 14, height: 14 },
    };
  });
  return PIPES.map(([a, b]) => ({
    id: `p-${a}-${b}`, source: a, target: b, sourceHandle: "sb", targetHandle: "tt", type: "smoothstep", animated: true,
    style: { stroke: "#7CC4FF", strokeWidth: 1.25, opacity: 0.7 },
  }));
}

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function Canvas({ unified }) {
  const [nodes, setNodes, onNodesChange] = useNodesState(buildNodes(unified, layout(unified)));
  const [edges, setEdges, onEdgesChange] = useEdgesState(buildEdges(unified, layout(unified)));
  const first = useRef(true);
  const current = useRef(nodes);
  current.current = nodes;
  const { setViewport } = useReactFlow();
  const wrap = useRef(null);

  // Tween every tool from where it is to its place in the new state
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    const target = layout(unified);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEdges([]);
    let raf = 0;
    const from = {};
    current.current.forEach((n) => { from[n.id] = { ...n.position, w: n.width ?? n.style?.width, h: n.height ?? n.style?.height }; });
    const t0 = performance.now();
    const dur = reduce ? 0 : 850;
    const step = (now) => {
      const k = dur ? Math.min(1, (now - t0) / dur) : 1;
      const e = easeInOut(k);
      const base = buildNodes(unified, target);
      setNodes(base.map((n) => {
        const f = from[n.id];
        if (!f || n.type !== "tool") return { ...n, className: k < 1 ? "pf-enter" : "" };
        const t = target[n.id];
        const w = f.w + (t.w - f.w) * e, h = f.h + (t.h - f.h) * e;
        return { ...n, position: { x: f.x + (t.x - f.x) * e, y: f.y + (t.y - f.y) * e }, width: w, height: h, style: { width: w, height: h } };
      }));
      if (k < 1) raf = requestAnimationFrame(step);
      else setEdges(buildEdges(unified, target));
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [unified, setNodes, setEdges]);

  // The drawing is W x H units; scale it to the frame (keeping a strip at the bottom for the
  // React Flow credit) whenever the frame changes size. Measured directly, not with fitView,
  // because the canvas mounts lazily and fitView can run before the frame has its size.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const fit = () => {
      const { width: cw, height: ch } = el.getBoundingClientRect();
      if (!cw || !ch) return;
      const zoom = Math.min(cw / W, (ch - 18) / H);
      setViewport({ x: (cw - W * zoom) / 2, y: 0, zoom });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [setViewport]);

  return (
    <div ref={wrap} className="absolute inset-0">
    <ReactFlow
      nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} nodeTypes={nodeTypes}
      minZoom={0.2} maxZoom={2} style={{ background: "transparent" }}
      zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} panOnDrag={false} panOnScroll={false} preventScrolling={false}
      nodesConnectable={false} elementsSelectable={false} edgesFocusable={false} nodesFocusable={false}
      proOptions={{ hideAttribution: false }}
      className="pf-canvas" aria-label="Diagram of the business's tools"
    />
    </div>
  );
}

export default function PlatformFlowCanvas({ unified }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  if (!ready) return null;
  return (
    <ReactFlowProvider>
      <Canvas unified={unified} />
    </ReactFlowProvider>
  );
}
