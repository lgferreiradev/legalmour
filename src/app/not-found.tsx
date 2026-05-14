import { Container, Button } from "@/components/ui";
import { getWhatsAppLink } from "@/content/business";

/* ── 404 — PROMPT_MESTRE §10.4 ──
   Página 404 customizada mantendo identidade da marca.
   Sem parecer genérica. */

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-lg-noir">
      <Container className="text-center">
        {/* Número grande decorativo */}
        <span
          aria-hidden="true"
          className="block font-display italic text-[clamp(6rem,20vw,12rem)] leading-none text-lg-graphite select-none"
        >
          404
        </span>

        <h1 className="font-display italic text-h2 text-lg-pearl mt-lg mb-md">
          Página não encontrada.
        </h1>

        <p className="font-body text-body-lg text-lg-pearl-dim max-w-md mx-auto mb-2xl">
          A página que você procura não existe ou foi movida. Mas estamos aqui — no salão e no WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-md">
          <Button variant="primary" href={getWhatsAppLink("default")} target="_blank" rel="noopener noreferrer" className="group">
            Fale conosco
          </Button>
          <Button variant="secondary" href="/">
            Voltar ao início
          </Button>
        </div>
      </Container>
    </section>
  );
}
