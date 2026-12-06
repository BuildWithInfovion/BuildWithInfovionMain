// Motion helpers shared by the light-theme pages.
//
// - loadGsap(): GSAP and ScrollTrigger, loaded on demand (never in the first bundle) and
//   registered once.
// - useLenis(): weighted inertia scrolling (Lenis) driven by GSAP's ticker, so ScrollTrigger
//   pins and scrubs stay in step with the smoothed scroll position.
// - useStagger(): blocks marked data-stagger rise in once when they reach the viewport, children
//   0.07 s apart. Nothing is hidden in the HTML (crawlers and visitors without JavaScript see
//   everything); only blocks still below the fold after load are hidden, then revealed.
// Everything is skipped for visitors who prefer reduced motion. Only transform and opacity move.
import { useEffect } from "react";

let gsapPromise = null;
export function loadGsap() {
  if (!gsapPromise) {
    gsapPromise = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
      const gsap = g.gsap || g.default;
      const ScrollTrigger = st.ScrollTrigger || st.default;
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    });
  }
  return gsapPromise;
}

export const prefersReduced = () =>
  typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled || prefersReduced()) return undefined;
    let lenis = null;
    let tick = null;
    let alive = true;
    Promise.all([import("lenis"), loadGsap()]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
      if (!alive) return;
      lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, anchors: { offset: -96 } });
      window.__lenis = lenis; // lets tooling and tests scroll programmatically
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    });
    return () => {
      alive = false;
      if (lenis) lenis.destroy();
      if (tick) loadGsap().then(({ gsap }) => gsap.ticker.remove(tick));
      delete window.__lenis;
    };
  }, [enabled]);
}

export function useStagger(rootRef, deps = []) {
  useEffect(() => {
    const root = rootRef?.current;
    if (!root || prefersReduced() || typeof IntersectionObserver === "undefined") return undefined;
    const fold = window.innerHeight * 0.9;
    const blocks = [...root.querySelectorAll("[data-stagger]")].filter((el) => el.getBoundingClientRect().top > fold);
    if (!blocks.length) return undefined;
    blocks.forEach((el) => {
      [...el.children].forEach((c, i) => c.style.setProperty("--s", String(Math.min(i, 8))));
      el.setAttribute("data-pending", "");
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        e.target.setAttribute("data-in", "");
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    blocks.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}
