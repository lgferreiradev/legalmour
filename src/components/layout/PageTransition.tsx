"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/* ── Page Transition / Loader Inicial — PROMPT_MESTRE §6.1 & DS §8.4 ──
   Cortina preta cobre tela por 600ms, logo Le Glamour aparece em fade,
   cortina sobe revelando hero.
   Só executa uma vez na entrada inicial do site. */

export function PageTransition() {
  const [phase, setPhase] = useState<"logo" | "reveal" | "done">("logo");

  useEffect(() => {
    /* Respeitar prefers-reduced-motion */
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setPhase("done");
      return;
    }

    /* Fase 1: logo visível por 600ms */
    const logoTimer = setTimeout(() => setPhase("reveal"), 600);
    /* Fase 2: cortina sobe em 400ms, depois remove */
    const doneTimer = setTimeout(() => setPhase("done"), 1100);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center",
        "bg-lg-noir",
        "transition-transform duration-[400ms] ease-out-expo",
        phase === "reveal" && "-translate-y-full"
      )}
    >
      <Image
        src="/images/logo-le-glamour.png"
        alt=""
        width={200}
        height={60}
        className={cn(
          "h-12 w-auto",
          "transition-opacity duration-[300ms]",
          phase === "logo" ? "opacity-100" : "opacity-0"
        )}
        priority
      />
    </div>
  );
}
