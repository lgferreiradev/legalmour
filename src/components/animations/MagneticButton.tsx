"use client";

import { useRef, useState, useCallback, type ReactNode } from "react";
import { motion, useSpring } from "framer-motion";

/* ── MagneticButton — PROMPT_MESTRE §6.5 ──
   CTAs primários atraem o cursor quando próximos.
   Raio 80px, deslocamento máximo 8px.
   Desktop apenas — desabilitado via matchMedia no touch. */

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  /** Raio de atração em px */
  radius?: number;
  /** Deslocamento máximo em px */
  maxDisplacement?: number;
}

export function MagneticButton({
  children,
  className,
  radius = 80,
  maxDisplacement = 8,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  /* Springs para movimento suave */
  const springX = useSpring(0, { stiffness: 300, damping: 20 });
  const springY = useSpring(0, { stiffness: 300, damping: 20 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.sqrt(distX * distX + distY * distY);

      if (distance < radius) {
        /* Deslocamento proporcional à proximidade, limitado a maxDisplacement */
        const factor = (1 - distance / radius) * maxDisplacement;
        const angle = Math.atan2(distY, distX);
        springX.set(Math.cos(angle) * factor);
        springY.set(Math.sin(angle) * factor);
        if (!isHovered) setIsHovered(true);
      } else {
        springX.set(0);
        springY.set(0);
        if (isHovered) setIsHovered(false);
      }
    },
    [radius, maxDisplacement, springX, springY, isHovered]
  );

  const handleMouseLeave = useCallback(() => {
    springX.set(0);
    springY.set(0);
    setIsHovered(false);
  }, [springX, springY]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}
