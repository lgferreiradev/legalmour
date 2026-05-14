import Link from "next/link";
import { Container, Button } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { SERVICES } from "@/content/services";
import { getWhatsAppLink } from "@/content/business";
import {
  Microscope,
  Palette,
  Scissors,
  Sparkles,
  Eye,
  Hand,
  ArrowRight,
} from "lucide-react";

export const metadata = generatePageMetadata({
  title: "Serviços — Le Glamour Studio Hair em Uberaba/MG",
  description:
    "Conheça os serviços do Le Glamour Studio Hair em Uberaba: terapia capilar, coloração, mechas, cortes com visagismo, progressiva, maquiagem e manicure.",
  path: "/servicos",
});

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  Microscope,
  Palette,
  Scissors,
  Sparkles,
  Eye,
  Hand,
};

const breadcrumbs = [{ label: "Serviços", href: "/servicos" }];

export default function ServicosPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Serviços", href: "/servicos" },
        ])}
      />

      <InternalHero
        title="Nossos Serviços"
        image="/images/salon/escovas-maquiagens.jpg"
        imageAlt="Serviços do Le Glamour Studio Hair em Uberaba"
        breadcrumbs={breadcrumbs}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="grid gap-lg md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.icon];
              return (
                <Link
                  key={service.slug}
                  href={`/servicos/${service.slug}`}
                  className="group bg-lg-noir border border-lg-graphite rounded-lg-lg p-xl flex flex-col gap-md transition-all duration-base hover:border-lg-bordeaux-glow hover:-translate-y-0.5 hover:shadow-lg-md"
                >
                  {Icon && (
                    <Icon
                      size={32}
                      strokeWidth={1.5}
                      className="text-lg-bordeaux-glow transition-colors duration-base group-hover:text-lg-pearl"
                    />
                  )}

                  <h2 className="font-display text-h3 text-lg-pearl">
                    {service.title}
                  </h2>

                  <p className="font-body text-body text-lg-pearl-dim leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>

                  <span className="inline-flex items-center gap-xs font-body text-small text-lg-bordeaux-glow group-hover:gap-sm transition-all duration-base">
                    Saiba mais
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-3xl text-center">
            <Button
              variant="primary"
              href={getWhatsAppLink("default")}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              Agendar pelo WhatsApp
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
