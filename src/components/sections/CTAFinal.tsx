"use client";

import { Container, Button } from "@/components/ui";
import { RevealOnScroll, MagneticButton } from "@/components/animations";
import { getWhatsAppLink } from "@/content/business";

/* ── CTA Final — PROMPT_MESTRE §4.1.11 ──
   Faixa única com headline grande + botão WhatsApp grande.
   Cursor magnético no CTA (desktop). */

export function CTAFinal() {
  return (
    <section
      aria-label="Agendar horário no Le Glamour"
      className="lg-section lg-section--no-divider relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #5C0F1C 0%, #8B1A2B 40%, #B82236 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 3px)",
        }}
      />
      <Container>
        <RevealOnScroll className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="font-display italic text-h1 text-lg-pearl mb-xl">
            Reserve seu horário no Le Glamour.
          </h2>
          <p className="font-body text-body-lg text-lg-pearl/80 mb-2xl max-w-lg mx-auto">
            Técnica, sensibilidade e mais de 30 anos de tradição esperando por você.
          </p>
          <MagneticButton className="inline-block">
            <Button
              variant="primary"
              size="lg"
              href={getWhatsAppLink("default")}
              target="_blank"
              rel="noopener noreferrer"
              className="group !bg-lg-pearl !text-lg-bordeaux-deep hover:!bg-white !border-lg-pearl/50 !shadow-[0_4px_24px_rgba(0,0,0,0.25)]"
            >
              Agendar pelo WhatsApp
            </Button>
          </MagneticButton>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
