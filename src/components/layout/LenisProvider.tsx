"use client";

import { useLenis } from "@/hooks";

/* ── Lenis Provider ──
   Client component que ativa smooth scroll globalmente.
   Incluído no layout raiz. */

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useLenis();
  return <>{children}</>;
}
