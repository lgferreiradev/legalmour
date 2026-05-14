import { Container } from "@/components/ui";

/* ── Faixa de credibilidade — PROMPT_MESTRE §4.1.3 ──
   3 indicadores: "30+ anos de tradição", "Equipe especializada", "Uberaba/MG".
   Tipografia Cinzel pequena, tracking aberto, divisores bordeaux. */

const INDICATORS = [
  "30+ anos de tradição",
  "Equipe especializada",
  "Uberaba/MG",
];

export function CredibilityBar() {
  return (
    <section
      aria-label="Diferenciais do Le Glamour"
      className="border-y border-lg-graphite/50 bg-lg-noir"
    >
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 py-lg sm:py-xl">
          {INDICATORS.map((text, i) => (
            <div key={text} className="flex items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block w-px h-4 bg-lg-bordeaux mx-8"
                />
              )}
              <span className="lg-cinzel text-micro text-lg-pearl-dim">
                {text}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
