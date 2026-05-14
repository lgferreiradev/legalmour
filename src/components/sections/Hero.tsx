"use client";

import { Button } from "@/components/ui";
import { HeroParallaxVideo, HeroParallaxText } from "@/components/animations";
import { getWhatsAppLink } from "@/content/business";
import { motion } from "framer-motion";

/* ── Hero — PROMPT_MESTRE §4.1.2 ──
   100vh (min 720px). Vídeo em loop + overlay + headline + CTAs.
   Parallax no vídeo e texto. Stagger reveal nos elementos. */

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      className="relative min-h-[720px] h-screen flex items-center justify-center overflow-hidden"
      aria-label="Apresentação do Le Glamour Studio Hair"
    >
      {/* ── Vídeo de fundo com parallax ── */}
      <HeroParallaxVideo className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/salon/salao-central.jpg"
          aria-hidden="true"
          className="w-full h-full object-cover"
        >
          <source src="/videos/hero-desktop.mp4" type="video/mp4" />
        </video>
      </HeroParallaxVideo>

      {/* ── Overlays (DS §2.3) ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-lg-vignette"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-lg-spotlight"
      />
      {/* Escurecimento base para legibilidade do texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-lg-noir/50"
      />

      {/* ── Conteúdo do hero com parallax de texto ── */}
      <HeroParallaxText className="relative z-10 text-center px-5 max-w-3xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {/* Headline — Cormorant Garamond Italic (PROMPT_MESTRE §4.1.2) */}
          <motion.h1
            variants={fadeUp}
            className="font-display italic text-hero text-lg-pearl mb-lg"
          >
            Tradição que se reinventa há mais de 30 anos.
          </motion.h1>

          {/* Subheadline — Inter 400 (PROMPT_MESTRE §4.1.2) */}
          <motion.p
            variants={fadeUp}
            className="font-body text-body-lg md:text-h4 text-lg-pearl-dim max-w-[540px] mx-auto mb-2xl leading-relaxed"
          >
            Le Glamour Studio Hair — onde técnica, sensibilidade e estética se encontram. Em Uberaba/MG.
          </motion.p>

          {/* CTAs — primário + secundário (PROMPT_MESTRE §4.1.2) */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-md"
          >
            <Button
              variant="primary"
              size="lg"
              href={getWhatsAppLink("default")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto group"
            >
              Agendar pelo WhatsApp
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="#sobre"
              className="w-full sm:w-auto"
            >
              Conhecer o Studio
            </Button>
          </motion.div>
        </motion.div>
      </HeroParallaxText>

      {/* ── Scroll indicator (PROMPT_MESTRE §4.1.2) ── */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="lg-cinzel text-[0.625rem] text-lg-pearl-dim tracking-[0.2em]">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-lg-pearl-dim to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
