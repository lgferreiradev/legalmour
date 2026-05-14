"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ── RevealOnScroll — PROMPT_MESTRE §6.3 & DS §8.3 ──
   opacity: 0 → 1, translateY: 32px → 0
   duration 1000ms, ease out-expo, threshold 15%, once: true.
   Listas usam stagger de 80ms entre filhos. */

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  /** Delay em ms antes de iniciar (para stagger manual) */
  delay?: number;
  /** Direção do reveal */
  direction?: "up" | "down" | "left" | "right";
  /** Se true, desabilita a animação (para prefers-reduced-motion via hook) */
  disabled?: boolean;
  as?: "div" | "section" | "article" | "li" | "span";
}

const directionMap: Record<string, { x?: number; y?: number }> = {
  up: { y: 32 },
  down: { y: -32 },
  left: { x: 32 },
  right: { x: -32 },
};

const hidden = { opacity: 0 } as const;
const visible = { opacity: 1, x: 0, y: 0 } as const;

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  direction = "up",
  disabled = false,
  as = "div",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.15, /* threshold 15% (PROMPT_MESTRE §6.3) */
  });

  const MotionTag = motion[as] as typeof motion.div;

  /* Se disabled (prefers-reduced-motion), renderiza sem animação */
  if (disabled) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const offset = directionMap[direction];

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ ...hidden, ...offset }}
      animate={isInView ? visible : { ...hidden, ...offset }}
      transition={{
        duration: 1,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1], /* --lg-ease-out-expo */
      }}
    >
      {children}
    </MotionTag>
  );
}

/* ── StaggerChildren — Wrapper para stagger automático ──
   Aplica delay incremental de 80ms a cada filho RevealOnScroll. */

interface StaggerChildrenProps {
  children: React.ReactNode;
  className?: string;
  /** Intervalo de stagger em ms (padrão: 80ms conforme DS §8.3) */
  stagger?: number;
  as?: "div" | "ul" | "ol" | "section";
}

export function StaggerChildren({
  children,
  className,
  stagger = 80,
  as = "div",
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.15,
  });

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger / 1000,
          },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}

/* Variantes para filhos dentro de StaggerChildren */
export const staggerChildVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};
