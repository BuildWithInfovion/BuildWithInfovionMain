// The Infovion logo as inline vector art: two braces (code), the orbit (the business it wraps
// round) and the INFOVION wordmark. Traced once from the official artwork, so it is sharp at any
// size and takes its colour from the page: braces and letters use currentColor, the orbit uses
// --orbit (deep orbit blue on light pages, the original sky blue on dark ones).
//
// Entrance (CSS only, so it runs in the prerendered page without waiting for JavaScript and never
// delays the first paint): the orbit draws itself from the break at the top of the ring, the
// braces open out from their points, and the letters rise out of a mask. 0.5 s, power3.out.
// Visitors who prefer reduced motion see the finished logo.
import React, { useId } from "react";
import { BRACE, BRACE_R, ORBIT, LETTERS } from "./logoPaths";

const Mark = ({ animate }) => (
  <g className="ivl-mark">
    {/* far side of the orbit, behind the braces */}
    <path className={`ivl-orbit ${animate ? "ivl-anim" : ""}`} d={ORBIT} pathLength="100" fill="none" stroke="var(--orbit, #0A7BD1)" strokeWidth="26" strokeLinecap="round" />
    <g fill="currentColor" fillRule="evenodd">
      <path className={`ivl-brace ivl-brace-l ${animate ? "ivl-anim" : ""}`} d={BRACE} />
      {/* the rotation sits on a wrapper: CSS transform-origin would otherwise move the pivot */}
      <g transform={BRACE_R}><path className={`ivl-brace ivl-brace-r ${animate ? "ivl-anim" : ""}`} d={BRACE} /></g>
    </g>
  </g>
);

const Word = ({ animate, clip }) => (
  <g clipPath={animate ? `url(#${clip})` : undefined} fill="currentColor" fillRule="evenodd">
    {animate && (
      <defs>
        <clipPath id={clip}><rect x="250" y="900" width="870" height="150" /></clipPath>
      </defs>
    )}
    {LETTERS.map((d, i) => <path key={i} d={d} className={animate ? "ivl-letter" : undefined} style={animate ? { "--i": i } : undefined} />)}
  </g>
);

/**
 * variant:
 *  - "lockup": mark beside the wordmark (header)
 *  - "stacked": mark above the wordmark (the original arrangement)
 *  - "mark": the mark alone
 *  - "wordmark": the letters alone (footer)
 * title: accessible name; leave empty when the surrounding link already names the company.
 */
export default function InfovionLogo({ variant = "lockup", className = "", animate = false, title = "" }) {
  const clip = `ivl-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true, focusable: "false" };

  if (variant === "mark") {
    return (
      <svg viewBox="0 -12 1390 904" className={`ivl ${className}`} {...a11y}>
        <Mark animate={animate} />
      </svg>
    );
  }
  if (variant === "wordmark") {
    return (
      <svg viewBox="262 906 846 140" className={`ivl ${className}`} {...a11y}>
        <Word animate={animate} clip={clip} />
      </svg>
    );
  }
  if (variant === "stacked") {
    return (
      <svg viewBox="0 -12 1390 1062" className={`ivl ${className}`} {...a11y}>
        <Mark animate={animate} />
        <Word animate={animate} clip={clip} />
      </svg>
    );
  }
  // lockup: the wordmark at 2.36× sits level with the centre of the orbit, beside the mark
  return (
    <svg viewBox="0 -12 3500 904" className={`ivl ${className}`} {...a11y}>
      <Mark animate={animate} />
      <g transform="translate(901.5 -1874.5) scale(2.36)">
        <Word animate={animate} clip={clip} />
      </g>
    </svg>
  );
}
