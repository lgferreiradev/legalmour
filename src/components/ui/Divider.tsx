import { cn } from "@/lib/utils";

/* ── Divider — DESIGN_SYSTEM.md §7.5 ──
   Linha horizontal 1px com gradiente que fade nas pontas. */

interface DividerProps {
  className?: string;
  /** Margem vertical — padrão lg-space-3xl (64px) */
  spacing?: "sm" | "md" | "lg";
}

const spacingMap = {
  sm: "my-xl",     /* 32px */
  md: "my-2xl",    /* 48px */
  lg: "my-3xl",    /* 64px */
};

function Divider({ className, spacing = "lg" }: DividerProps) {
  return (
    <hr
      aria-hidden="true"
      className={cn(
        "lg-divider border-0",
        spacingMap[spacing],
        className
      )}
    />
  );
}

export { Divider };
export type { DividerProps };
