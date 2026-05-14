import { cn } from "@/lib/utils";

type DividerVariant = "dark" | "light" | "transition";

interface SectionDividerProps {
  variant?: DividerVariant;
  className?: string;
}

function SectionDivider({ variant = "dark", className }: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "lg-section-divider",
        variant === "dark" && "lg-section-divider--dark",
        variant === "light" && "lg-section-divider--light",
        variant === "transition" && "lg-section-divider--transition",
        className
      )}
    >
      <span className="lg-section-divider__ornament text-sm">&#9830;</span>
    </div>
  );
}

export { SectionDivider };
