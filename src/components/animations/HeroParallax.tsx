"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ── Hero Parallax — PROMPT_MESTRE §6.4 ──
   Vídeo: translateY = scrollY * 0.3 (limitado)
   Texto: translateY = scrollY * 0.15, opacity = 1 - scrollY/500
   Aplicado via Framer Motion useScroll + useTransform. */

interface HeroParallaxVideoProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroParallaxVideo({ children, className }: HeroParallaxVideoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  /* Vídeo se move para baixo conforme scroll (parallax 0.3x) */
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        y,
        willChange: "transform",
      }}
    >
      {children}
    </motion.div>
  );
}

interface HeroParallaxTextProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroParallaxText({ children, className }: HeroParallaxTextProps) {
  const { scrollY } = useScroll();

  /* Texto sobe mais devagar e desaparece (parallax 0.15x) */
  const y = useTransform(scrollY, [0, 500], [0, 75]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <motion.div
      className={className}
      style={{
        y,
        opacity,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </motion.div>
  );
}
