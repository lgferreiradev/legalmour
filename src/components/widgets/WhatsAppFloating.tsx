"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { getWhatsAppLink } from "@/content/business";

/* ── WhatsApp Flutuante — PROMPT_MESTRE §4.1.13 ──
   Botão circular bordeaux, canto inferior direito.
   Tooltip "Fale conosco" aparece após 3s.
   Pulso sutil a cada 8s.
   Tamanho 56x56px mínimo (PROMPT_MESTRE §9). */

export function WhatsAppFloating() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [shouldPulse, setShouldPulse] = useState(false);

  /* Tooltip aparece após 3s (PROMPT_MESTRE §4.1.13) */
  useEffect(() => {
    const tooltipTimer = setTimeout(() => setShowTooltip(true), 3000);
    return () => clearTimeout(tooltipTimer);
  }, []);

  /* Pulso sutil a cada 8s (PROMPT_MESTRE §4.1.13) */
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setShouldPulse(true);
      /* Remove a classe após a animação para poder repetir */
      setTimeout(() => setShouldPulse(false), 2000);
    }, 8000);
    return () => clearInterval(pulseInterval);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex items-center gap-3">
      {/* Tooltip */}
      <div
        className={cn(
          "bg-lg-onyx text-lg-pearl text-small font-body",
          "px-4 py-2 rounded-lg-lg border border-lg-graphite",
          "shadow-lg-md",
          "transition-all duration-slow ease-out-expo",
          "whitespace-nowrap",
          showTooltip
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-4 pointer-events-none"
        )}
        role="status"
        aria-live="polite"
      >
        Fale conosco
      </div>

      {/* Botão */}
      <a
        href={getWhatsAppLink("default")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
        className={cn(
          "flex items-center justify-center",
          "w-14 h-14",
          "rounded-lg-full",
          "bg-lg-bordeaux text-lg-pearl",
          "shadow-lg-md hover:shadow-lg-glow-bordeaux",
          "hover:-translate-y-0.5",
          "transition-all duration-base ease-out-expo",
          shouldPulse && "animate-pulse-subtle"
        )}
        onClick={() => setShowTooltip(false)}
      >
        <MessageCircle size={24} strokeWidth={1.5} />
      </a>
    </div>
  );
}
