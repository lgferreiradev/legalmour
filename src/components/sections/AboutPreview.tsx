"use client";

import Image from "next/image";
import { Container, Button } from "@/components/ui";
import { RevealOnScroll, ImageHover } from "@/components/animations";
import { BUSINESS } from "@/content/business";

/* ── Sobre o Studio (preview na home) — PROMPT_MESTRE §4.1.4 ──
   2 colunas desktop (texto esquerda, foto direita com vinheta), 1 coluna mobile.
   Selo "Desde [ANO]". CTA "Nossa história completa" → /sobre. */

export function AboutPreview() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="lg-section bg-lg-onyx"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2xl lg:gap-3xl items-center">
          {/* ── Texto ── */}
          <RevealOnScroll>
            <div>
              {/* Badge "Sobre o Studio" */}
              <span className="lg-cinzel text-micro text-lg-bordeaux mb-lg block">
                Sobre o Studio
              </span>

              <h2
                id="about-heading"
                className="font-display italic text-h2 text-lg-pearl mb-xl"
              >
                Mais do que um salão — um ofício refinado por gerações.
              </h2>

              <div className="space-y-md text-body-lg text-lg-pearl-dim font-body leading-relaxed max-w-lg">
                <p>
                  Há mais de três décadas, refinamos um ofício. Cada cliente que cruza
                  nossa porta encontra mais do que um corte — encontra leitura, escuta
                  e técnica acumulada por gerações.
                </p>
                <p>
                  No Le Glamour, o tempo não passou — se acumulou. Em cada protocolo de
                  terapia capilar, em cada mecha posicionada à mão, em cada corte guiado
                  por visagismo. A tradição aqui não é nostalgia: é precisão que só o
                  tempo ensina.
                </p>
              </div>

              {/* Selo "Desde [ANO]" */}
              <div className="mt-xl mb-xl inline-flex items-center gap-xs border border-lg-graphite px-md py-xs rounded-lg-sm">
                <span className="lg-cinzel text-micro text-lg-pearl-dim">
                  Desde {BUSINESS.foundedYear}
                </span>
              </div>

              <div className="mt-md">
                <Button variant="secondary" size="sm" href="/sobre">
                  Nossa história completa
                </Button>
              </div>
            </div>
          </RevealOnScroll>

          {/* ── Foto ── */}
          <RevealOnScroll delay={200}>
            <ImageHover aspectRatio="4/5" className="rounded-lg-lg">
              <Image
                src="/images/salon/salao-completo.jpg"
                alt="Interior do Le Glamour Studio Hair — ambiente premium com estações de trabalho"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ImageHover>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
