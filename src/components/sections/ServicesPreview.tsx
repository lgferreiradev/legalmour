"use client";

import Link from "next/link";
import { Container, Button } from "@/components/ui";
import { RevealOnScroll } from "@/components/animations";
import { SERVICES } from "@/content/services";
import {
  Microscope,
  Palette,
  Scissors,
  Sparkles,
  Eye,
  Hand,
  ArrowRight,
} from "lucide-react";

/* ── Serviços (preview na home) — PROMPT_MESTRE §4.1.6 ──
   Grid editorial mosaico (variar tamanhos como revista).
   6 categorias. Ícone Lucide (stroke 1.5), título Cormorant,
   descrição 1 linha, link "Ver detalhes". */

const iconMap: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  Microscope,
  Palette,
  Scissors,
  Sparkles,
  Eye,
  Hand,
};

/* Layout mosaico: primeiros 2 maiores, 4 menores */
const gridClasses = [
  "sm:col-span-2 lg:col-span-1 lg:row-span-2", /* Terapia Capilar — grande */
  "sm:col-span-2 lg:col-span-1 lg:row-span-2", /* Coloração — grande */
  "", /* Cortes */
  "", /* Progressiva */
  "", /* Maquiagem */
  "", /* Manicure */
];

export function ServicesPreview() {
  return (
    <section
      id="servicos"
      aria-labelledby="services-heading"
      className="lg-section bg-lg-onyx"
    >
      <Container>
        {/* Cabeçalho */}
        <RevealOnScroll className="text-center mb-3xl">
          <span className="lg-cinzel text-micro text-lg-bordeaux mb-lg block">
            Nossos Serviços
          </span>
          <h2
            id="services-heading"
            className="font-display italic text-h2 text-lg-pearl"
          >
            Cada serviço, um protocolo de precisão.
          </h2>
        </RevealOnScroll>

        {/* Grid mosaico */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <RevealOnScroll key={service.slug} delay={i * 80}>
                <Link
                  href={`/servicos/${service.slug}`}
                  className={`
                    group block
                    relative overflow-hidden
                    bg-lg-noir border border-lg-graphite rounded-lg-lg
                    p-xl lg:p-2xl
                    transition-all duration-slow ease-out-expo
                    hover:-translate-y-1 hover:border-[rgba(139,26,43,0.3)] hover:shadow-lg-lg
                    ${gridClasses[i]}
                  `}
                >
                  {/* Ícone */}
                  {Icon && (
                    <div className="mb-lg text-lg-bordeaux">
                      <Icon
                        size={i < 2 ? 32 : 24}
                        strokeWidth={1.5}
                      />
                    </div>
                  )}

                  {/* Título */}
                  <h3 className="font-display text-h4 lg:text-h3 text-lg-pearl mb-xs group-hover:text-lg-bordeaux-glow transition-colors duration-base">
                    {service.title}
                  </h3>

                  {/* Descrição */}
                  <p className="font-body text-small text-lg-pearl-dim mb-lg leading-relaxed">
                    {service.shortDescription}
                  </p>

                  {/* Link */}
                  <span className="inline-flex items-center gap-1 font-title text-micro uppercase tracking-[0.12em] text-lg-bordeaux group-hover:text-lg-bordeaux-glow transition-colors duration-base">
                    Ver detalhes
                    <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-base group-hover:translate-x-1" />
                  </span>

                  {/* Linha bordeaux animada */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-lg-bordeaux transition-[width] duration-slow ease-out-expo"
                  />
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* CTA final */}
        <RevealOnScroll className="text-center mt-3xl">
          <Button variant="secondary" href="/servicos">
            Ver todos os serviços
          </Button>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
