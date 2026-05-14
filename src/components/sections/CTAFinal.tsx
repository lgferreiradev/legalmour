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
      className="lg-section bg-lg-noir lg-brushed border-y border-lg-graphite/50"
    >
      <Container>
        <RevealOnScroll className="text-center max-w-2xl mx-auto">
          <h2 className="font-display italic text-h1 text-lg-pearl mb-xl">
            Reserve seu horário no Le Glamour.
          </h2>
          <p className="font-body text-body-lg text-lg-pearl-dim mb-2xl max-w-lg mx-auto">
            Técnica, sensibilidade e mais de 30 anos de tradição esperando por você.
          </p>
          <MagneticButton className="inline-block">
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
          </MagneticButton>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
