"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/* ── Lenis Smooth Scroll — PROMPT_MESTRE §6.2 ──
   Smooth scroll global, lerp 0.1, smoothWheel true.
   smoothTouch false: mobile usa scroll nativo. */

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    /* Respeitar prefers-reduced-motion (DS §8.5) */
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    /* Não ativar em touch devices (PROMPT_MESTRE §6.2: smoothTouch false) */
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      touchMultiplier: isTouchDevice ? 0 : undefined,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
