import { Container } from "@/components/ui";
import { BUSINESS } from "@/content/business";
import { MapPin, Phone, Clock } from "lucide-react";

/* ── Localização — PROMPT_MESTRE §4.1.10 ──
   Mapa Google Maps embed (lazy). Endereço, horário, telefone, WhatsApp.
   Schema LocalBusiness/HairSalon já está no layout global. */

export function Location() {
  const mapQuery = encodeURIComponent(BUSINESS.address.full);

  return (
    <section
      id="localizacao"
      aria-labelledby="location-heading"
      className="lg-section bg-lg-onyx"
    >
      <Container>
        <div className="text-center mb-3xl">
          <span className="lg-cinzel text-micro text-lg-bordeaux mb-lg block">
            Localização
          </span>
          <h2
            id="location-heading"
            className="font-display italic text-h2 text-lg-pearl"
          >
            Venha nos visitar.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2xl">
          {/* Mapa */}
          <div className="rounded-lg-lg overflow-hidden border border-lg-graphite aspect-video lg:aspect-auto lg:min-h-[400px]">
            <iframe
              title="Localização do Le Glamour Studio Hair no mapa"
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${mapQuery}`}
              width="100%"
              height="100%"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Info */}
          <div className="space-y-xl">
            {/* Endereço */}
            <div className="flex items-start gap-md">
              <div className="mt-1 p-xs rounded-lg-md bg-lg-noir border border-lg-graphite">
                <MapPin size={20} strokeWidth={1.5} className="text-lg-bordeaux" />
              </div>
              <div>
                <h3 className="lg-cinzel text-micro text-lg-pearl mb-xs">
                  Endereço
                </h3>
                <address className="not-italic font-body text-body text-lg-pearl-dim leading-relaxed">
                  {BUSINESS.address.street}<br />
                  {BUSINESS.address.neighborhood}<br />
                  {BUSINESS.address.city} — {BUSINESS.address.state}<br />
                  CEP: {BUSINESS.address.zip}
                </address>
              </div>
            </div>

            {/* Telefone */}
            <div className="flex items-start gap-md">
              <div className="mt-1 p-xs rounded-lg-md bg-lg-noir border border-lg-graphite">
                <Phone size={20} strokeWidth={1.5} className="text-lg-bordeaux" />
              </div>
              <div>
                <h3 className="lg-cinzel text-micro text-lg-pearl mb-xs">
                  Telefone / WhatsApp
                </h3>
                <a
                  href={BUSINESS.phone.tel}
                  className="font-body text-body text-lg-pearl-dim hover:text-lg-pearl transition-colors duration-fast block"
                >
                  {BUSINESS.phone.display}
                </a>
              </div>
            </div>

            {/* Horário */}
            <div className="flex items-start gap-md">
              <div className="mt-1 p-xs rounded-lg-md bg-lg-noir border border-lg-graphite">
                <Clock size={20} strokeWidth={1.5} className="text-lg-bordeaux" />
              </div>
              <div>
                <h3 className="lg-cinzel text-micro text-lg-pearl mb-xs">
                  Horário de Funcionamento
                </h3>
                <p className="font-body text-body text-lg-pearl-dim leading-relaxed">
                  {BUSINESS.openingHours.display}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
