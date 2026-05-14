import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { TEAM } from "@/content/team";
import { ArrowRight } from "lucide-react";

export const metadata = generatePageMetadata({
  title: "Equipe — Profissionais do Le Glamour Studio Hair em Uberaba",
  description:
    "Conheça os profissionais do Le Glamour Studio Hair: Dahyanne Dorneles, Maria Helena, Larissa Cristina e equipe de manicure. Especialistas em terapia capilar, coloração, visagismo e mais.",
  path: "/equipe",
});

export default function EquipePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", href: "/" }, { name: "Equipe", href: "/equipe" }])} />

      <InternalHero
        title="Nossa Equipe"
        subtitle="Profissionais que transformam técnica em confiança."
        image="/images/salon/salao-central.jpg"
        imageAlt="Equipe do Le Glamour Studio Hair"
        breadcrumbs={[{ label: "Equipe", href: "/equipe" }]}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2xl">
            {TEAM.map((member) => (
              <Link
                key={member.slug}
                href={`/equipe/${member.slug}`}
                className="group block"
              >
                <article className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-xl items-start bg-lg-noir border border-lg-graphite rounded-lg-lg p-xl hover:border-[rgba(139,26,43,0.3)] hover:-translate-y-1 hover:shadow-lg-lg transition-all duration-slow ease-out-expo relative overflow-hidden">
                  {/* Foto */}
                  <div className="relative aspect-[3/4] rounded-lg-lg overflow-hidden bg-lg-onyx">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="200px"
                      className="object-cover transition-transform duration-[800ms] ease-out-expo group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Info */}
                  <div className="space-y-xs">
                    <h2 className="font-display text-h3 text-lg-pearl group-hover:text-lg-bordeaux-glow transition-colors duration-base">
                      {member.name}
                    </h2>
                    <p className="lg-cinzel text-micro text-lg-bordeaux">
                      {member.role}
                    </p>
                    <p className="font-body text-small text-lg-pearl-dim leading-relaxed mt-md">
                      {member.description.slice(0, 200)}...
                    </p>
                    <span className="inline-flex items-center gap-1 font-title text-micro uppercase tracking-[0.12em] text-lg-bordeaux group-hover:text-lg-bordeaux-glow transition-colors duration-base mt-md">
                      Ver perfil completo
                      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-base group-hover:translate-x-1" />
                    </span>
                  </div>

                  {/* Linha bordeaux */}
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-lg-bordeaux transition-[width] duration-slow ease-out-expo" />
                </article>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
