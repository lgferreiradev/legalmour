"use client";

import Link from "next/link";
import { Container, PlaceholderImage } from "@/components/ui";
import { RevealOnScroll, ImageHover } from "@/components/animations";
import { TEAM } from "@/content/team";
import { ArrowRight } from "lucide-react";

/* ── Equipe (preview na home) — PROMPT_MESTRE §4.1.5 ──
   Grid de 4 cards (desktop 4 colunas, tablet 2, mobile 1).
   Foto 3:4 com hover scale, nome Cormorant, especialidades Cinzel micro,
   breve descrição Inter, link "Conhecer →". Stagger reveal. */

export function TeamPreview() {
  return (
    <section
      id="equipe"
      aria-labelledby="team-heading"
      className="lg-section-light"
    >
      <Container>
        {/* Cabeçalho */}
        <RevealOnScroll className="text-center mb-3xl">
          <span className="lg-cinzel text-micro text-lg-bordeaux mb-lg block">
            Nossa Equipe
          </span>
          <h2
            id="team-heading"
            className="font-display italic text-h2 text-lg-noir"
          >
            Quem cuida de você no Le Glamour.
          </h2>
        </RevealOnScroll>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-lg">
          {TEAM.map((member, i) => (
            <RevealOnScroll key={member.slug} delay={i * 80}>
              <Link
                href={`/equipe/${member.slug}`}
                className="group block"
              >
                <article className="space-y-md">
                  {/* Foto 3:4 — mockup placeholder */}
                  <ImageHover
                    aspectRatio="3/4"
                    className="rounded-lg-lg overflow-hidden shadow-lg-md"
                  >
                    <PlaceholderImage name={member.name} role={member.role} />
                  </ImageHover>

                  {/* Info */}
                  <div className="space-y-xs">
                    <h3 className="font-display text-h4 text-lg-noir group-hover:text-lg-bordeaux transition-colors duration-base">
                      {member.name}
                    </h3>
                    <p className="lg-cinzel text-micro text-lg-silver">
                      {member.role}
                    </p>
                    <p className="font-body text-small text-lg-graphite line-clamp-2">
                      {member.description.slice(0, 120)}...
                    </p>
                    <span className="inline-flex items-center gap-1 font-title text-micro uppercase tracking-[0.12em] text-lg-bordeaux group-hover:text-lg-bordeaux-glow transition-colors duration-base">
                      Conhecer
                      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-base group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
