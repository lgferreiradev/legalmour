"use client";

import Image from "next/image";
import Link from "next/link";
import { Container, Button, Badge } from "@/components/ui";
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
    <section className="lg-section bg-lg-onyx">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-3xl items-start">
          {/* Foto */}
          <RevealOnScroll>
            <ImageHover aspectRatio="3/4" className="rounded-lg-lg bg-lg-noir sticky top-24">
              <Image
                src={member.image}
                alt={`${member.name} — ${member.role}`}
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
                priority
              />
            </ImageHover>
          </RevealOnScroll>

          {/* Conteúdo */}
          <RevealOnScroll delay={200}>
            <div>
              {/* Especialidades */}
              <div className="flex flex-wrap gap-xs mb-lg">
                {member.specialties.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>

              <h2 className="lg-cinzel text-micro text-lg-bordeaux mb-xs">
                {member.role}
              </h2>

              {/* Bio completa */}
              <div className="font-body text-body-lg text-lg-pearl-dim leading-relaxed space-y-md mt-xl">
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
            <h3 className="font-display italic text-h3 text-lg-pearl mb-xl">
              Conheça também
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-lg">
              {relatedMembers.map((m) => (
                <Link key={m.slug} href={`/equipe/${m.slug}`} className="group block">
                  <div className="relative aspect-[3/4] rounded-lg-lg overflow-hidden bg-lg-noir mb-md">
                    <Image
                      src={m.image}
                      alt={`${m.name} — ${m.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[800ms] ease-out-expo group-hover:scale-[1.04]"
                    />
                  </div>
                  <h4 className="font-display text-h4 text-lg-pearl group-hover:text-lg-bordeaux-glow transition-colors duration-base">
                    {m.name}
                  </h4>
                  <p className="lg-cinzel text-micro text-lg-pearl-dim">{m.role}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
