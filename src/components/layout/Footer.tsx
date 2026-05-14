import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/content/business";
import { Container } from "@/components/ui";
import { IconInstagram, IconFacebook } from "@/components/ui/SocialIcons";

/* ── Footer — PROMPT_MESTRE §4.1.12 ──
   4 colunas desktop, 1 mobile.
   Marca + redes | Navegação | Contato (NAP) | Horário.
   Textura brushed metal (DS §6.1, §12). */

export function Footer() {
  return (
    <footer className="lg-brushed border-t border-lg-graphite/50">
      <Container>
        <div className="py-3xl lg:py-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl lg:gap-lg">
            {/* ── Coluna 1: Marca ── */}
            <div className="space-y-lg">
              <Link href="/" aria-label={`${BUSINESS.name} — Página inicial`}>
                <Image
                  src="/images/logo-le-glamour.png"
                  alt={`Logo ${BUSINESS.name}`}
                  width={160}
                  height={48}
                  className="h-10 w-auto"
                />
              </Link>
              <p className="font-body text-small text-lg-pearl-dim max-w-xs leading-relaxed">
                {BUSINESS.tagline}
              </p>
              {/* Redes sociais */}
              <div className="flex gap-4">
                {BUSINESS.social.instagram && !BUSINESS.social.instagram.startsWith("[") && (
                  <a
                    href={BUSINESS.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram do Le Glamour"
                    className="text-lg-pearl-dim hover:text-lg-bordeaux-glow transition-colors duration-fast"
                  >
                    <IconInstagram size={20} />
                  </a>
                )}
                {BUSINESS.social.facebook && !BUSINESS.social.facebook.startsWith("[") && (
                  <a
                    href={BUSINESS.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook do Le Glamour"
                    className="text-lg-pearl-dim hover:text-lg-bordeaux-glow transition-colors duration-fast"
                  >
                    <IconFacebook size={20} />
                  </a>
                )}
              </div>
            </div>

            {/* ── Coluna 2: Navegação ── */}
            <div>
              <h3 className="lg-cinzel text-micro text-lg-pearl mb-lg">
                Navegação
              </h3>
              <ul className="space-y-xs">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="
                        font-body text-small text-lg-pearl-dim
                        hover:text-lg-pearl
                        transition-colors duration-fast
                      "
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Coluna 3: Contato (NAP completo) ── */}
            <div>
              <h3 className="lg-cinzel text-micro text-lg-pearl mb-lg">
                Contato
              </h3>
              <ul className="space-y-md">
                <li className="flex items-start gap-xs text-small text-lg-pearl-dim">
                  <MapPin
                    size={16}
                    strokeWidth={1.5}
                    className="mt-0.5 flex-shrink-0 text-lg-bordeaux"
                  />
                  <address className="not-italic font-body leading-relaxed">
                    {BUSINESS.address.full}
                  </address>
                </li>
                <li>
                  <a
                    href={BUSINESS.phone.tel}
                    className="flex items-center gap-xs text-small text-lg-pearl-dim hover:text-lg-pearl transition-colors duration-fast font-body"
                  >
                    <Phone size={16} strokeWidth={1.5} className="text-lg-bordeaux" />
                    {BUSINESS.phone.display}
                  </a>
                </li>
              </ul>
            </div>

            {/* ── Coluna 4: Horário ── */}
            <div>
              <h3 className="lg-cinzel text-micro text-lg-pearl mb-lg">
                Horário
              </h3>
              <div className="flex items-start gap-xs text-small text-lg-pearl-dim font-body">
                <Clock
                  size={16}
                  strokeWidth={1.5}
                  className="mt-0.5 flex-shrink-0 text-lg-bordeaux"
                />
                <p className="leading-relaxed">
                  {BUSINESS.openingHours.display}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Linha inferior ── */}
        <div className="border-t border-lg-graphite/50 py-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-xs text-micro text-lg-silver font-body">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS.name}. Todos os direitos reservados.
            </p>
            {!BUSINESS.cnpj.startsWith("[") && (
              <p>CNPJ: {BUSINESS.cnpj}</p>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
