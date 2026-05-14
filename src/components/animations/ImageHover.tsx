"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

/* ── ImageHover — PROMPT_MESTRE §6.6 ──
   Scale 1.0 → 1.04 em 800ms ease-out-expo.
   Overlay escuro rgba(10,10,11,0.4) → 0 na mesma duração.
   Implementado em CSS puro para melhor performance. */

interface ImageHoverProps extends HTMLAttributes<HTMLDivElement> {
  /** Aspect ratio do container (ex: "3/4" para fotos da equipe) */
  aspectRatio?: string;
}

const ImageHover = forwardRef<HTMLDivElement, ImageHoverProps>(
  ({ className, aspectRatio, children, style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden group",
          className
        )}
        style={{ aspectRatio, ...style }}
        {...props}
      >
        {/* Container da imagem com scale */}
        <div
          className="
            absolute inset-0
            transition-transform duration-[800ms] ease-out-expo
            group-hover:scale-[1.04]
          "
        >
          {children}
        </div>

        {/* Overlay escuro que desaparece no hover (DS §6.6) */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0 z-10
            bg-[rgba(10,10,11,0.4)]
            transition-opacity duration-[800ms] ease-out-expo
            group-hover:opacity-0
          "
        />
      </div>
    );
  }
);

ImageHover.displayName = "ImageHover";

export { ImageHover };
