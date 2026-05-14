"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

/* ── Card — DESIGN_SYSTEM.md §7.2 ──
   Background onyx, borda graphite, hover com lift + linha bordeaux animada.
   A linha bordeaux cresce de 0% a 100% no hover (via pseudo-elemento). */

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Se true, desabilita hover effects (útil para cards estáticos) */
  static?: boolean;
  /** Tag HTML do wrapper */
  as?: "div" | "article" | "section";
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, static: isStatic = false, as: Tag = "div", children, ...props }, ref) => {
    return (
      <Tag
        ref={ref}
        className={cn(
          /* Base */
          "relative overflow-hidden",
          "bg-lg-onyx border border-lg-graphite rounded-lg-lg",
          "p-xl",
          "transition-all duration-slow ease-out-expo",
          /* Linha bordeaux que cresce no hover (pseudo-elemento via CSS abaixo) */
          !isStatic && [
            "group",
            "hover:-translate-y-1 hover:border-[rgba(139,26,43,0.3)] hover:shadow-lg-lg",
          ],
          className
        )}
        {...props}
      >
        {children}
        {/* Linha bordeaux animada no bottom */}
        {!isStatic && (
          <span
            aria-hidden="true"
            className="
              absolute bottom-0 left-0 h-[2px]
              w-0 group-hover:w-full
              bg-lg-bordeaux
              transition-[width] duration-slow ease-out-expo
            "
          />
        )}
      </Tag>
    );
  }
);

Card.displayName = "Card";

export { Card };
export type { CardProps };
