"use client";

import { useState } from "react";
import Image from "next/image";
import { Container, Button } from "@/components/ui";
import { RevealOnScroll } from "@/components/animations";
import { TESTIMONIALS } from "@/content/testimonials";
import { BUSINESS } from "@/content/business";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Depoimentos — PROMPT_MESTRE §4.1.8 ──
   Carrossel com depoimentos reais (ou placeholders).
   Aspas Cormorant grandes em bordeaux, texto Inter, nome Cinzel. */

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  const testimonial = TESTIMONIALS[current];

  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-heading"
      className="lg-section bg-lg-onyx"
    >
      <Container>
        <RevealOnScroll className="text-center mb-3xl">
          <span className="lg-cinzel text-micro text-lg-bordeaux mb-lg block">
            Depoimentos
          </span>
          <h2
            id="testimonials-heading"
            className="font-display italic text-h2 text-lg-pearl"
          >
            O que dizem sobre nós.
          </h2>
        </RevealOnScroll>

        {/* Carrossel */}
        <div className="max-w-2xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Aspas grandes em bordeaux */}
              <span
                aria-hidden="true"
                className="block font-display italic text-[4rem] leading-none text-lg-bordeaux mb-md"
              >
                &ldquo;
              </span>

              {/* Texto */}
              <blockquote className="font-body text-body-lg md:text-h4 text-lg-pearl leading-relaxed mb-xl">
                {testimonial.text}
              </blockquote>

              {/* Estrelas */}
              <div className="flex justify-center gap-1 mb-md" aria-label={`${testimonial.rating} de 5 estrelas`}>
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    strokeWidth={1.5}
                    className="text-lg-bordeaux fill-lg-bordeaux"
                  />
                ))}
              </div>

              {/* Autor */}
              <cite className="not-italic lg-cinzel text-micro text-lg-pearl-dim">
                {testimonial.author}
              </cite>

              {/* Screenshot da avaliação Google */}
              {testimonial.image && (
                <div className="mt-xl mx-auto max-w-sm rounded-lg-lg overflow-hidden shadow-lg border border-lg-graphite/30">
                  <Image
                    src={testimonial.image}
                    alt={`Avaliação Google de ${testimonial.author}`}
                    width={400}
                    height={300}
                    sizes="(max-width: 640px) 90vw, 400px"
                    className="w-full h-auto"
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Controles */}
          <div className="flex items-center justify-center gap-md mt-2xl">
            <button
              onClick={prev}
              aria-label="Depoimento anterior"
              className="p-2 text-lg-pearl-dim hover:text-lg-pearl border border-lg-graphite rounded-lg-md hover:border-lg-bordeaux transition-all duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lg-bordeaux-glow focus-visible:ring-offset-2 focus-visible:ring-offset-lg-onyx"
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>

            {/* Indicadores */}
            <div className="flex gap-2" role="tablist" aria-label="Navegação de depoimentos">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Depoimento ${i + 1}`}
                  onClick={() => setCurrent(i)}
                  className={`
                    w-2 h-2 rounded-lg-full transition-all duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lg-bordeaux-glow focus-visible:ring-offset-2 focus-visible:ring-offset-lg-onyx
                    ${i === current ? "bg-lg-bordeaux w-6" : "bg-lg-graphite hover:bg-lg-pearl-dim"}
                  `}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Próximo depoimento"
              className="p-2 text-lg-pearl-dim hover:text-lg-pearl border border-lg-graphite rounded-lg-md hover:border-lg-bordeaux transition-all duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lg-bordeaux-glow focus-visible:ring-offset-2 focus-visible:ring-offset-lg-onyx"
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* CTA Google Reviews */}
          {!BUSINESS.social.gbp.startsWith("[") && (
            <div className="mt-2xl">
              <Button
                variant="ghost"
                size="sm"
                href={BUSINESS.social.gbp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ler avaliações no Google
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
