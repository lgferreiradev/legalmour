import type { Metadata } from "next";
import Image from "next/image";
import { BUSINESS, getWhatsAppLink } from "@/content/business";
import { MapPin, Stethoscope, CalendarClock, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Meus Links",
  description: `Links rápidos do ${BUSINESS.name} — agende, visite e conheça nosso salão.`,
  robots: { index: false, follow: false },
};

const LINKS = [
  {
    label: "Como Chegar",
    description: "Veja no mapa e trace sua rota",
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address.full)}`,
    icon: MapPin,
  },
  {
    label: "Avaliação Capilar",
    description: "Agende sua avaliação personalizada",
    href: "https://wa.me/5534988557684?text=Vim%20pelo%20instagram%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20!%20",
    icon: Stethoscope,
  },
  {
    label: "Agendar Horário",
    description: "Marque seu horário pelo WhatsApp",
    href: getWhatsAppLink("default"),
    icon: CalendarClock,
  },
  {
    label: "Nosso Site",
    description: "Conheça todos os nossos serviços",
    href: "https://leglamour.site",
    icon: Globe,
  },
] as const;

export default function MeusLinksPage() {
  return (
    <div className="min-h-screen bg-lg-noir flex flex-col items-center relative overflow-hidden">
      {/* Spotlight decorativo */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(139,26,43,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-auto px-5 py-12 flex flex-col items-center">
        {/* Logo / Avatar */}
        <div className="mb-6 rounded-full border-2 border-lg-bordeaux p-1 shadow-[0_0_24px_rgba(139,26,43,0.35)]">
          <Image
            src="/images/logo-le-glamour.png"
            alt={`Logo ${BUSINESS.name}`}
            width={96}
            height={96}
            className="w-24 h-24 rounded-full object-contain bg-lg-onyx p-2"
            priority
          />
        </div>

        {/* Nome e tagline */}
        <h1 className="font-title text-lg uppercase tracking-[0.15em] text-lg-pearl font-medium text-center">
          {BUSINESS.name}
        </h1>
        <p className="mt-2 font-body text-small text-lg-pearl-dim text-center max-w-xs leading-relaxed">
          Há mais de 30 anos transformando beleza em Uberaba&nbsp;—&nbsp;MG
        </p>

        {/* Divider */}
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-lg-bordeaux to-transparent my-8" />

        {/* Links */}
        <nav className="w-full flex flex-col gap-4" aria-label="Links rápidos">
          {LINKS.map(({ label, description, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group relative flex items-center gap-4
                w-full px-5 py-4
                bg-lg-onyx/80 border border-lg-graphite
                rounded-xl
                transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
                hover:border-lg-bordeaux hover:bg-lg-graphite/60
                hover:shadow-[0_0_24px_rgba(139,26,43,0.2)]
                hover:scale-[1.02]
                active:scale-[0.98]
              "
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-lg-noir border border-lg-graphite flex items-center justify-center transition-colors duration-300 group-hover:border-lg-bordeaux/50">
                <Icon
                  size={20}
                  strokeWidth={1.5}
                  className="text-lg-bordeaux transition-colors duration-300 group-hover:text-lg-bordeaux-glow"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="block font-title text-xs sm:text-sm uppercase tracking-[0.1em] text-lg-pearl font-medium whitespace-nowrap">
                  {label}
                </span>
                <span className="block font-body text-[11px] sm:text-xs text-lg-silver mt-0.5">
                  {description}
                </span>
              </div>
              <svg
                className="flex-shrink-0 w-4 h-4 text-lg-silver transition-all duration-300 group-hover:text-lg-bordeaux-glow group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </nav>

        {/* Footer info */}
        <div className="mt-10 text-center space-y-2">
          <p className="font-body text-xs text-lg-silver">
            {BUSINESS.openingHours.display}
          </p>
          <a
            href={BUSINESS.phone.tel}
            className="font-body text-xs text-lg-pearl-dim hover:text-lg-bordeaux-glow transition-colors duration-200 block"
          >
            {BUSINESS.phone.display}
          </a>
          <p className="font-body text-xs text-lg-silver/50 pt-2">
            {BUSINESS.address.city} — {BUSINESS.address.state}
          </p>
        </div>
      </div>
    </div>
  );
}
