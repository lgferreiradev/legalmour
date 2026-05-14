"use client";

import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/* ── Variantes conforme DESIGN_SYSTEM.md §7.1 ── */

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: never;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    /* Gradiente bordeaux dimensional */
    "bg-lg-bordeaux text-lg-pearl",
    "border border-white/10",
    "shadow-lg-md",
    /* Shimmer via pseudo-elemento */
    "relative overflow-hidden",
    /* Hover: lift + glow (DS §7.1) */
    "hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(10,10,11,0.12),0_4px_8px_rgba(10,10,11,0.06),0_0_24px_rgba(139,26,43,0.35)]",
    /* Active: press down (DS §7.1) */
    "active:translate-y-0 active:shadow-lg-inset",
  ].join(" "),

  secondary: [
    "bg-transparent text-lg-pearl",
    "border border-lg-pearl-dim",
    "hover:border-lg-bordeaux-glow hover:text-lg-bordeaux-glow",
  ].join(" "),

  ghost: [
    "bg-transparent text-lg-pearl-dim",
    "hover:text-lg-pearl",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-6 py-2.5 text-[0.8125rem]",
  md: "px-10 py-4 text-[0.875rem]",
  lg: "px-12 py-5 text-base",
};

const baseStyles = [
  "inline-flex items-center justify-center gap-2",
  "font-title uppercase tracking-[0.15em] font-medium",
  "rounded-lg-md",
  "transition-all duration-base ease-out-expo",
  "cursor-pointer select-none",
  "min-h-[48px]", /* WCAG touch target (PROMPT_MESTRE §9) */
].join(" ");

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant = "primary",
      size = "md",
      className,
      children,
      ...rest
    } = props;

    const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

    /* Se tem href, renderiza como <a> */
    if ("href" in rest && rest.href) {
      const { href, ...anchorProps } = rest as ButtonAsLink;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...anchorProps}
        >
          {children}
          {variant === "primary" && <ShimmerOverlay />}
        </a>
      );
    }

    const buttonProps = rest as ButtonAsButton;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...buttonProps}
      >
        {children}
        {variant === "primary" && <ShimmerOverlay />}
      </button>
    );
  }
);

Button.displayName = "Button";

/* Sweep de luz no hover (DS §7.1 — shimmer effect) */
function ShimmerOverlay() {
  return (
    <span
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0
        -translate-x-full
        bg-gradient-to-r from-transparent via-white/20 to-transparent
        transition-transform duration-[800ms] ease-out-expo
        group-hover:translate-x-full
      "
    />
  );
}

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };
