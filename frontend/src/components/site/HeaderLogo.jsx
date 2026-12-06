import React from "react";

/*
  The official logo, animated in its own parts. public/brand/logo/ holds the original artwork
  (public/brand/infovion-lockup-h.png, 427 × 120) split by colour into four layers on the same
  canvas: the blue orbit, the left and right braces, and the wordmark. Every pixel sits in exactly
  one layer, so stacked at rest they are the original logo, pixel for pixel. Styles: `.ivx` in
  src/index.css.

  intro  the braces open, the orbit expands from between them, the letters rise and a light
         sweeps the wordmark (header, once per page load; pure CSS, so it runs from the
         prerendered HTML before any JavaScript)
  idle   a light laps the orbit every four seconds and the orbit sways slowly
  hover  the braces spread, the orbit tilts and the light sweeps the wordmark again
*/
const RING = "M184.57 53.01A91.5 27 -3 1 0 1.83 62.59A91.5 27 -3 1 0 184.57 53.01";
const LAP = "4s";
const L = "/brand/logo/";

// Left and right edges of each letter, in % of the logo's width (measured on the artwork)
const LETTERS = [[47.89, 49.06], [51.41, 40.63], [59.84, 35.01], [65.22, 26.81], [72.95, 19.32], [80.44, 16.51], [83.96, 8.08], [91.92, 0]];

// A dash of `len` (out of 100) whose head moves once round the orbit per lap
const Light = ({ len, width, stroke, opacity = 1 }) => (
  <path d={RING} pathLength="100" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeDasharray={`${len} ${100 - len}`} opacity={opacity}>
    <animate attributeName="stroke-dashoffset" from={len} to={len - 100} dur={LAP} repeatCount="indefinite" />
  </path>
);

const Layer = ({ src, className = "" }) => <img src={`${L}${src}.webp`} alt="" width="427" height="120" decoding="async" className={`ivx-layer ${className}`} />;

export default function HeaderLogo({ className = "h-9 sm:h-10", intro = false }) {
  return (
    <span role="img" aria-label="Infovion" className={`ivx ${className}`} data-intro={intro ? "" : undefined}>
      <span className="ivx-orbit" aria-hidden="true">
        <span className="ivx-orbit-in">
          <Layer src="ring" />
          <span className="logo-light ivx-light">
            <svg viewBox="0 0 427 120" className="absolute inset-0 h-full w-full overflow-visible" style={{ mixBlendMode: "screen" }}>
              <defs>
                <filter id="ivx-glow" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="4" /></filter>
                <linearGradient id="ivx-depth" gradientUnits="userSpaceOnUse" x1="0" y1="28" x2="0" y2="88">
                  <stop offset="0" stopColor="#38b6ff" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#7dd3fc" stopOpacity="1" />
                </linearGradient>
              </defs>
              <g filter="url(#ivx-glow)"><Light len={16} width={9} stroke="url(#ivx-depth)" opacity={0.55} /></g>
            </svg>
            {/* the light itself, only on the orbit's own pixels */}
            <svg viewBox="0 0 427 120" className="ivx-on-ring absolute inset-0 h-full w-full" style={{ mixBlendMode: "screen" }}>
              <Light len={30} width={8} stroke="#38b6ff" opacity={0.45} />
              <Light len={14} width={8} stroke="#a5e4ff" opacity={0.8} />
              <Light len={4} width={8} stroke="#ffffff" />
            </svg>
          </span>
        </span>
      </span>
      <Layer src="brace-l" className="ivx-bl" />
      <Layer src="brace-r" className="ivx-br" />
      {LETTERS.map(([l, r], i) => (
        <span key={i} className="ivx-letter" style={{ clipPath: `inset(34% ${r}% 34% ${l}%)`, "--i": i }} aria-hidden="true">
          <Layer src="word" />
        </span>
      ))}
      <span className="ivx-shine" aria-hidden="true" />
    </span>
  );
}
