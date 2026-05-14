import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

/* ── Container — DESIGN_SYSTEM.md §4.2 ──
   max-width 1280px, paddings responsivos.
   Usa a classe .lg-container definida em globals.css. */

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "article" | "main";
}

const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ as: Tag = "div", className, children, ...props }, ref) => {
    return (
      <Tag
        ref={ref}
        className={cn("lg-container", className)}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Container.displayName = "Container";

export { Container };
export type { ContainerProps };
