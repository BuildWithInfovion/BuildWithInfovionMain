// Generates src/styles/legacy-light.css: light-theme equivalents for the dark-theme colour
// utilities that pages written for the old dark site still use (text-white, text-slate-300,
// bg-[#080a0f], border-white/10, ...). Each rule applies only inside .lt (every page except
// Cyvion, see layouts/MainLayout.jsx) and never inside [data-dark], so product screens and the
// one dark section keep their original colours.
//
// Runs before every build (package.json) and can be run by hand: node scripts/light-remap.mjs
// New pages should use the light tokens directly (text-ink, text-muted, border-line, ...);
// this file exists so that older pages read correctly without rewriting each one.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const SRC = path.join(root, "src");
const OUT = path.join(SRC, "styles", "legacy-light.css");
const SKIP_DIRS = [path.join(SRC, "pages", "cyvion"), path.join(SRC, "components", "cyvion"), path.join(SRC, "styles")];

const files = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) { if (!SKIP_DIRS.includes(p)) walk(p); }
    else if (/\.(jsx?|mjs)$/.test(f.name)) files.push(p);
  }
})(SRC);

const TOKEN = /(?<![\w-])((?:[a-z-]+:)*)(text|bg|border(?:-[trblxy])?|divide|decoration|from|via|to|ring|outline|placeholder|shadow|fill|stroke)-([^\s"'`{}\\]+)/g;
const tokens = new Set();
for (const f of files) {
  const s = fs.readFileSync(f, "utf8");
  for (const m of s.matchAll(TOKEN)) tokens.add(m[0].replace(/[,;)]+$/, ""));
}

// ── colour helpers ────────────────────────────────────────────────────────
const SLATE_TEXT = { 50: "#0F172A", 100: "#0F172A", 200: "#1E293B", 300: "#334155", 400: "#475569", 500: "#64748B", 600: "#94A3B8" };
const HUE_TEXT = { sky: "#0B66B8", teal: "#0B66B8", cyan: "#0B66B8", blue: "#0B66B8", emerald: "#047857", green: "#047857", amber: "#B45309", yellow: "#A16207", orange: "#C2410C", rose: "#BE123C", red: "#B91C1C", pink: "#BE185D", violet: "#6D28D9", purple: "#7E22CE", indigo: "#4338CA" };
const HUE_RGB = { sky: "11 102 184", teal: "11 102 184", cyan: "11 102 184", blue: "11 102 184", emerald: "4 120 87", green: "4 120 87", amber: "180 83 9", yellow: "161 98 7", orange: "194 65 12", rose: "190 18 60", red: "185 28 28", pink: "190 24 93", violet: "109 40 217", purple: "126 34 206", indigo: "67 56 202" };
const GREYS = ["slate", "gray", "zinc", "neutral", "stone"];

const alphaOf = (s) => {
  if (!s) return 1;
  const m = s.match(/^\[([\d.]+)\]$/);
  if (m) return Number(m[1]);
  if (/^\d+$/.test(s)) return Number(s) / 100;
  return null;
};
const hexLum = (hex) => {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (h.length !== 6) return null;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
// "white/80" | "slate-300" | "[#080a0f]/[0.98]" | "sky-300/40" → { kind, shade, alpha, hex }
const parseColour = (v) => {
  const [c, a] = v.split("/");
  const alpha = alphaOf(a);
  if (alpha === null) return null;
  if (c === "white") return { kind: "white", alpha };
  if (c === "black") return { kind: "black", alpha };
  const hex = c.match(/^\[(#[0-9a-fA-F]{3,6})\]$/);
  if (hex) return { kind: "hex", hex: hex[1], alpha, lum: hexLum(hex[1]) };
  const m = c.match(/^([a-z]+)-(\d{2,3})$/);
  if (m) return { kind: GREYS.includes(m[1]) ? "grey" : m[1], shade: Number(m[2]), alpha };
  const brand = c.match(/^brand-(accent2?|gold|blue)$/);
  if (brand) return { kind: "brandaccent", alpha };
  return null;
};
const rgba = (rgb, a) => `rgb(${rgb} / ${+a.toFixed(3)})`;

// Light value for each property, or null to leave the class alone
function textColour(c) {
  if (c.kind === "white") return c.alpha >= 0.8 ? "#0F172A" : c.alpha >= 0.6 ? "#334155" : c.alpha >= 0.4 ? "#64748B" : rgba("15 23 42", c.alpha);
  if (c.kind === "grey") return SLATE_TEXT[c.shade] ?? null;
  if (c.kind === "brandaccent") return "#0B66B8";
  if (HUE_TEXT[c.kind] && c.shade <= 500) return c.kind === "sky" && c.shade <= 50 ? "#084F8F" : HUE_TEXT[c.kind];
  if (c.kind === "hex" && c.lum !== null && c.lum > 0.75) return "#0F172A";
  return null;
}
function bgColour(c) {
  if (c.kind === "white") return c.alpha >= 1 ? null : c.alpha >= 0.1 ? "#E2E8F0" : rgba("15 23 42", c.alpha * 0.75 + 0.008);
  if (c.kind === "hex" && c.lum !== null && c.lum < 0.09) return c.alpha >= 1 ? "#FFFFFF" : rgba("255 255 255", c.alpha);
  // light black washes (form fields, wells) become white surfaces; heavier ones are overlays, left alone
  if (c.kind === "black" && c.alpha <= 0.4) return "#FFFFFF";
  if (c.kind === "grey" && c.shade >= 800) return c.alpha >= 1 ? "#FFFFFF" : rgba("255 255 255", c.alpha);
  if (c.kind === "grey" && c.shade === 700) return "#F1F5F9";
  if (HUE_RGB[c.kind] && c.alpha < 1) return rgba(HUE_RGB[c.kind], Math.min(c.alpha, 0.12));
  if (HUE_RGB[c.kind] && ["sky", "teal", "cyan"].includes(c.kind) && c.shade <= 400) return "#0B66B8";
  return null;
}
function borderColour(c) {
  if (c.kind === "white") return c.alpha >= 0.3 ? "#94A3B8" : c.alpha > 0.12 ? "#CBD5E1" : "#E2E8F0";
  if (c.kind === "grey" && c.shade >= 600) return "#E2E8F0";
  if (c.kind === "hex" && c.lum !== null && c.lum < 0.09) return "#E2E8F0";
  if (HUE_RGB[c.kind] && c.shade <= 400) return c.alpha < 1 ? rgba(HUE_RGB[c.kind], Math.max(0.3, Math.min(c.alpha + 0.1, 0.5))) : HUE_TEXT[c.kind];
  return null;
}

function declarations(util, value) {
  if (util === "shadow") {
    // dark drop shadows and coloured glows read as smudges on the light canvas
    return /^\[.*rgba\(/.test(value) ? "box-shadow: none" : null;
  }
  if (util === "placeholder") {
    const c = value.startsWith("text-") ? null : parseColour(value);
    return c && textColour(c) ? `color: ${textColour(c)}` : null;
  }
  const c = parseColour(value);
  if (!c) return null;
  switch (util) {
    case "text": { const v = textColour(c); return v && `color: ${v}`; }
    case "bg": { const v = bgColour(c); return v && `background-color: ${v}`; }
    case "border": case "border-t": case "border-b": case "border-l": case "border-r": case "border-x": case "border-y": case "divide": {
      const v = borderColour(c);
      if (!v) return null;
      const side = { "border-t": "top", "border-b": "bottom", "border-l": "left", "border-r": "right" }[util];
      if (util === "border-x") return `border-left-color: ${v}; border-right-color: ${v}`;
      if (util === "border-y") return `border-top-color: ${v}; border-bottom-color: ${v}`;
      return side ? `border-${side}-color: ${v}` : `border-color: ${v}`;
    }
    case "decoration": {
      if (c.kind !== "white") return null;
      return `text-decoration-color: ${c.alpha >= 1 ? "#0F172A" : rgba("15 23 42", Math.max(c.alpha, 0.28))}`;
    }
    case "from": case "via": case "to": {
      const dark = (c.kind === "hex" && c.lum !== null && c.lum < 0.09) || (c.kind === "grey" && c.shade >= 800);
      if (!dark) return null;
      const a = c.alpha;
      if (util === "from") return `--tw-gradient-from: ${rgba("255 255 255", a)} var(--tw-gradient-from-position); --tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)`;
      if (util === "via") return `--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-from), ${rgba("255 255 255", a)} var(--tw-gradient-via-position), var(--tw-gradient-to)`;
      return `--tw-gradient-to: ${rgba("255 255 255", a)} var(--tw-gradient-to-position)`;
    }
    case "ring": {
      if (c.kind === "hex" && c.lum !== null && c.lum < 0.09) return "--tw-ring-color: #FFFFFF";
      if (c.kind === "white") return "--tw-ring-color: #E2E8F0";
      return null;
    }
    case "outline": { const v = textColour(c); return v && `outline-color: ${v}`; }
    case "fill": { const v = c.kind === "white" ? "#0F172A" : null; return v && `fill: ${v}`; }
    case "stroke": { const v = c.kind === "white" ? "#0F172A" : null; return v && `stroke: ${v}`; }
    default: return null;
  }
}

const esc = (s) => s.replace(/([^a-zA-Z0-9_-])/g, "\\$1");
const GUARD = ":not([data-dark]):not([data-dark] *)";
const MEDIA = { sm: 640, md: 768, lg: 1024, xl: 1280 };

const rules = { base: [], sm: [], md: [], lg: [], xl: [] };
let mapped = 0;
for (const tok of [...tokens].sort()) {
  const m = tok.match(/^((?:[a-z-]+:)*)(text|bg|border(?:-[trblxy])?|divide|decoration|from|via|to|ring|outline|placeholder|shadow|fill|stroke)-(.+)$/);
  if (!m) continue;
  const variants = m[1] ? m[1].slice(0, -1).split(":") : [];
  const decl = declarations(m[2], m[3]);
  if (!decl) continue;
  let media = "base", before = ".lt ", pseudo = "", after = "", ok = true;
  for (const v of variants) {
    if (MEDIA[v]) media = v;
    else if (["hover", "focus", "focus-visible", "active", "focus-within"].includes(v)) pseudo += `:${v}`;
    else if (v === "group-hover") before = ".lt .group:hover ";
    else if (v === "group-focus-visible") before = ".lt .group:focus-visible ";
    else if (v === "group-open") before = ".lt .group[open] ";
    else if (v === "placeholder") after = "::placeholder";
    else ok = false;
  }
  if (!ok) continue;
  const cls = `.${esc(tok)}`;
  const target = m[2] === "divide" ? `${cls}${GUARD} > :not([hidden]) ~ :not([hidden])` : `${cls}${GUARD}${pseudo}${after}`;
  const sel = m[2] === "placeholder" ? `${before}${cls}${GUARD}::placeholder` : `${before}${target}`;
  const hoverWrap = pseudo.includes("hover");
  rules[media].push({ css: `${sel} { ${decl} }`, hoverWrap });
  mapped++;
}

const block = (list) => list.map((r) => r.css).join("\n");
let css = `/* Generated by scripts/light-remap.mjs from ${files.length} source files (${mapped} classes). Do not edit by hand. */\n`;
css += block(rules.base) + "\n";
for (const k of ["sm", "md", "lg", "xl"]) if (rules[k].length) css += `@media (min-width: ${MEDIA[k]}px) {\n${block(rules[k])}\n}\n`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, css);
console.log(`light-remap: ${mapped} legacy colour classes mapped for the light theme`);
