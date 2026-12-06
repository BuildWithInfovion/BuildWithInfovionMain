// Generates src/styles/legacy-dark.css: harmonises the colour utilities that older pages still
// use (text-white/70, text-slate-500, bg-[#080a0f], border-white/10, teal and violet glows, ...)
// with the architectural dark tokens: canvas #07080A, surfaces #0E1015 / #14171F, hairlines at
// 8% / 16% white, headings #F8FAFC, body #94A3B8 and one cobalt accent (#2563EB, #60A5FA text).
// Each rule applies only inside .dk (every page except Cyvion, see layouts/MainLayout.jsx) and
// never inside [data-dark], so product screens keep their original colours.
//
// Runs before every build (package.json) and can be run by hand: node scripts/dark-remap.mjs
// New pages should use the tokens directly (text-ink, text-muted, bg-surface, border-line, ...).
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const SRC = path.join(root, "src");
const OUT = path.join(SRC, "styles", "legacy-dark.css");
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
// Cool hues collapse into the single cobalt accent; status hues (emerald, amber, rose, red) stay.
const COOL = ["sky", "teal", "cyan", "blue", "indigo", "violet", "purple", "fuchsia", "pink"];
const SLATE_TEXT = { 50: "#F8FAFC", 100: "#F8FAFC", 200: "#E2E8F0", 300: "#CBD5E1", 400: "#94A3B8", 500: "#8391A7", 600: "#788598" };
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

// Dark value for each property, or null to leave the class alone
function textColour(c) {
  if (c.kind === "white") return c.alpha >= 0.85 ? "#F8FAFC" : c.alpha >= 0.65 ? "#CBD5E1" : c.alpha >= 0.45 ? "#94A3B8" : "#788598";
  if (c.kind === "grey") return SLATE_TEXT[c.shade] ?? (c.shade >= 900 ? "#FFFFFF" : null);
  if (c.kind === "brandaccent") return "#60A5FA";
  if (COOL.includes(c.kind) && c.shade <= 500) return "#60A5FA";
  // near-black labels sat on the old teal gradient buttons, which are now cobalt
  if (c.kind === "hex" && c.lum !== null && c.lum < 0.05) return "#FFFFFF";
  return null;
}
function bgColour(c) {
  if (c.kind === "hex" && c.lum !== null && c.lum < 0.09) {
    const base = c.lum < 0.012 ? "7 8 10" : "14 16 21";
    return c.alpha >= 1 ? (c.lum < 0.012 ? "#07080A" : "#0E1015") : rgba(base, c.alpha);
  }
  if (c.kind === "grey" && c.shade >= 900) return c.alpha >= 1 ? "#07080A" : rgba("7 8 10", c.alpha);
  if (c.kind === "grey" && c.shade === 800) return c.alpha >= 1 ? "#14171F" : rgba("20 23 31", c.alpha);
  if (COOL.includes(c.kind) && c.alpha < 1) return rgba("37 99 235", Math.min(c.alpha, 0.14));
  if (COOL.includes(c.kind) && c.shade >= 200) return "#2563EB";
  return null;
}
function borderColour(c) {
  if (c.kind === "white") return c.alpha > 0.2 ? "rgba(255,255,255,.24)" : c.alpha > 0.1 ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.08)";
  if (c.kind === "grey" && c.shade >= 600) return "rgba(255,255,255,.08)";
  if (COOL.includes(c.kind)) return c.alpha < 1 ? rgba("59 130 246", Math.max(0.25, Math.min(c.alpha + 0.1, 0.45))) : "#3B82F6";
  return null;
}
const gradientStop = (c) => (COOL.includes(c.kind) ? (c.alpha < 1 ? rgba("37 99 235", Math.min(c.alpha, 0.5)) : "#2563EB") : null);

function declarations(util, value) {
  if (util === "shadow") {
    // coloured glows go; neutral depth shadows stay
    const m = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    return m && !(m[1] === m[2] && m[2] === m[3]) ? "box-shadow: none" : null;
  }
  if (util === "placeholder") {
    const c = value.startsWith("text-") ? null : parseColour(value);
    return c && c.kind === "grey" && c.shade >= 500 ? "color: #788598" : null;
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
    case "decoration": return COOL.includes(c.kind) ? "text-decoration-color: rgba(96,165,250,.45)" : null;
    case "from": case "via": case "to": {
      const v = gradientStop(c);
      if (!v) return null;
      if (util === "from") return `--tw-gradient-from: ${v} var(--tw-gradient-from-position); --tw-gradient-to: rgb(37 99 235 / 0) var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)`;
      if (util === "via") return `--tw-gradient-to: rgb(37 99 235 / 0) var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-from), ${v} var(--tw-gradient-via-position), var(--tw-gradient-to)`;
      return `--tw-gradient-to: ${v} var(--tw-gradient-to-position)`;
    }
    case "ring": return COOL.includes(c.kind) ? "--tw-ring-color: #3B82F6" : null;
    case "outline": return COOL.includes(c.kind) ? "outline-color: #60A5FA" : null;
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
  let media = "base", before = ".dk ", pseudo = "", after = "", ok = true;
  for (const v of variants) {
    if (MEDIA[v]) media = v;
    else if (["hover", "focus", "focus-visible", "active", "focus-within"].includes(v)) pseudo += `:${v}`;
    else if (v === "group-hover") before = ".dk .group:hover ";
    else if (v === "group-focus-visible") before = ".dk .group:focus-visible ";
    else if (v === "group-open") before = ".dk .group[open] ";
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
let css = `/* Generated by scripts/dark-remap.mjs from ${files.length} source files (${mapped} classes). Do not edit by hand. */\n`;
css += block(rules.base) + "\n";
for (const k of ["sm", "md", "lg", "xl"]) if (rules[k].length) css += `@media (min-width: ${MEDIA[k]}px) {\n${block(rules[k])}\n}\n`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, css);
console.log(`dark-remap: ${mapped} legacy colour classes harmonised with the dark tokens`);
