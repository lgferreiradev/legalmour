"use client";

import { useEffect, useState } from "react";

/* ── Hook para prefers-reduced-motion ──
   Usado por componentes de animação para desabilitar efeitos.
   Obrigatório por PROMPT_MESTRE §6.10 e DS §8.5. */

export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mql.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return prefersReduced;
}
