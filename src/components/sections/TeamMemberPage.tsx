"use client";

import Link from "next/link";
import { Container, Button, Badge, PlaceholderImage } from "@/components/ui";
import { RevealOnScroll, ImageHover } from "@/components/animations";
import { type TeamMember } from "@/content/team";
import { getWhatsAppLink } from "@/content/business";

/* ── Template de página de profissional — PROMPT_MESTRE §4.2 ──
   Reutilizado pelas 4 rotas /equipe/[slug].
   Schema Person é injetado no page.tsx de cada rota. */

interface TeamMemberPageProps {
  member: TeamMember;
  relatedMembers: TeamMember[];
}

export function TeamMemberPageContent({ member, relatedMembers }: TeamMemberPageProps) {
  return (
    <section className="lg-section-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-3xl items-start">
          {/* Foto — mockup placeholder */}
          <RevealOnScroll>
            <ImageHover aspectRatio="3/4" className="rounded-lg-lg overflow-hidden shadow-lg-lg sticky top-24">
              <PlaceholderImage name={member.name} role={member.role} />
            </ImageHover>
          </RevealOnScroll>

          {/* Conteúdo */}
          <RevealOnScroll delay={200}>
            <div>
              {/* Especialidades */}
              <div className="flex flex-wrap gap-xs mb-lg">
                {member.specialties.map((s) => (
                  <Badge key={s} className="!text-lg-bordeaux !border-lg-bordeaux">{s}</Badge>
                ))}
              </div>

              <h2 className="lg-cinzel text-micro text-lg-bordeaux mb-xs">
                {member.role}
              </h2>

              {/* Bio completa */}
              <div className="font-body text-body-lg text-lg-graphite leading-relaxed space-y-md mt-xl">
                <p>{member.description}</p>
              </div>

              {/* CTA contextual */}
              <div className="mt-2xl">
                <Button
                  variant="primary"
                  href={getWhatsAppLink(member.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  Agendar com {member.name.split(" ")[0]}
                </Button>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Profissionais relacionados */}
        {relatedMembers.length > 0 && (
          <div className="mt-4xl">
            <h3 className="font-display italic text-h3 text-lg-noir mb-xl">
              Conheça também
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-lg">
              {relatedMembers.map((m) => (
                <Link key={m.slug} href={`/equipe/${m.slug}`} className="group block">
                  <div className="relative aspect-[3/4] rounded-lg-lg overflow-hidden shadow-lg-md mb-md">
                    <PlaceholderImage name={m.name} role={m.role} />
                  </div>
                  <h4 className="font-display text-h4 text-lg-noir group-hover:text-lg-bordeaux transition-colors duration-base">
                    {m.name}
                  </h4>
                  <p className="lg-cinzel text-micro text-lg-silver">{m.role}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
