import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

/* ── Badge/Tag — DESIGN_SYSTEM.md §7.4 ──
   Caixa alta, font-title, tracking 0.12em, border 1px bordeaux, bg transparente. */

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline";
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "default", className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center",
          "font-title uppercase tracking-[0.12em] font-medium",
          "text-micro px-3 py-1",
          variant === "default" && "border border-lg-bordeaux text-lg-pearl bg-transparent",
          variant === "outline" && "border border-lg-graphite text-lg-pearl-dim bg-transparent",
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
export type { BadgeProps };
