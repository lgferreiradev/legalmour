import { Container, Button } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { Location } from "@/components/sections";
import { JsonLd } from "@/components/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { BUSINESS, getWhatsAppLink } from "@/content/business";
import { MessageCircle, Phone, MapPin } from "lucide-react";

export const metadata = generatePageMetadata({
  title: "Contato — Le Glamour Studio Hair em Uberaba/MG",
  description:
    "Entre em contato com o Le Glamour Studio Hair em Uberaba/MG. Agende pelo WhatsApp, ligue ou visite nosso salão. Endereço, telefone e mapa.",
  path: "/contato",
});

export default function ContatoPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Contato", href: "/contato" },
        ])}
      />

      <InternalHero
        title="Contato"
        subtitle="Estamos prontos para atender você."
        image="/images/salon/area-social.jpg"
        imageAlt="Área de recepção do Le Glamour Studio Hair"
        breadcrumbs={[{ label: "Contato", href: "/contato" }]}
      />

      {/* Canais de contato */}
      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-xl">
              {/* WhatsApp */}
              <a
                href={getWhatsAppLink("default")}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-lg-noir border border-lg-graphite rounded-lg-lg p-xl text-center hover:border-[rgba(139,26,43,0.3)] hover:-translate-y-1 hover:shadow-lg-lg transition-all duration-slow ease-out-expo"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg-full bg-lg-bordeaux/10 text-lg-bordeaux mb-md group-hover:bg-lg-bordeaux group-hover:text-lg-pearl transition-all duration-base">
                  <MessageCircle size={24} strokeWidth={1.5} />
                </div>
                <h2 className="font-display text-h4 text-lg-pearl mb-xs">WhatsApp</h2>
                <p className="font-body text-small text-lg-pearl-dim">{BUSINESS.phone.display}</p>
              </a>

              {/* Telefone */}
              <a
                href={BUSINESS.phone.tel}
                className="group block bg-lg-noir border border-lg-graphite rounded-lg-lg p-xl text-center hover:border-[rgba(139,26,43,0.3)] hover:-translate-y-1 hover:shadow-lg-lg transition-all duration-slow ease-out-expo"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg-full bg-lg-bordeaux/10 text-lg-bordeaux mb-md group-hover:bg-lg-bordeaux group-hover:text-lg-pearl transition-all duration-base">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <h2 className="font-display text-h4 text-lg-pearl mb-xs">Telefone</h2>
                <p className="font-body text-small text-lg-pearl-dim">{BUSINESS.phone.display}</p>
              </a>

              {/* Endereço */}
              <div className="bg-lg-noir border border-lg-graphite rounded-lg-lg p-xl text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg-full bg-lg-bordeaux/10 text-lg-bordeaux mb-md">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <h2 className="font-display text-h4 text-lg-pearl mb-xs">Endereço</h2>
                <address className="not-italic font-body text-small text-lg-pearl-dim leading-relaxed">
                  {BUSINESS.address.street}<br />
                  {BUSINESS.address.neighborhood}<br />
                  {BUSINESS.address.city} — {BUSINESS.address.state}
                </address>
              </div>
            </div>

            <div className="text-center mt-3xl">
              <Button
                variant="primary"
                size="lg"
                href={getWhatsAppLink("default")}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                Agendar pelo WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Mapa reutilizando seção Location */}
      <Location />
    </>
  );
}
