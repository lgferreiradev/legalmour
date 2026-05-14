"use client";

import Image from "next/image";
import { Container, Button } from "@/components/ui";
import { RevealOnScroll } from "@/components/animations";

/* ── Galeria (preview na home) — PROMPT_MESTRE §4.1.7 ──
   8-12 imagens em masonry/grid. Botão "Ver galeria completa" → /galeria.
   Usa fotos reais do salão disponíveis. */

const GALLERY_IMAGES = [
  { src: "/images/salon/interior-empresa.jpg", alt: "Interior premium do Le Glamour Studio Hair" },
  { src: "/images/salon/escovas-maquiagens.jpg", alt: "Estação de escovas e maquiagens do Le Glamour" },
  { src: "/images/salon/sala-terapia-capilar.jpg", alt: "Sala de terapia capilar com equipamentos especializados" },
  { src: "/images/salon/lavatorios-cafe.jpg", alt: "Lavatórios e área de café do salão" },
  { src: "/images/salon/penteados-maquiagens-noivas.jpg", alt: "Penteado e maquiagem para noivas" },
  { src: "/images/salon/micro-agulhamento.jpg", alt: "Procedimento de microagulhamento capilar" },
  { src: "/images/salon/sobrancelhas.jpg", alt: "Design de sobrancelhas com técnica de harmonização" },
  { src: "/images/salon/terapia-capilar.jpg", alt: "Sessão de terapia capilar no Le Glamour" },
];

export function GalleryPreview() {
  return (
    <section
      id="galeria"
      aria-labelledby="gallery-heading"
      className="lg-section-light"
    >
      <Container>
        {/* Cabeçalho */}
        <RevealOnScroll className="text-center mb-3xl">
          <span className="lg-cinzel text-micro text-lg-bordeaux mb-lg block">
            Galeria
          </span>
          <h2
            id="gallery-heading"
            className="font-display italic text-h2 text-lg-noir"
          >
            O que nosso trabalho fala por nós.
          </h2>
        </RevealOnScroll>

        {/* Grid masonry-like (2 colunas mobile, 3 tablet, 4 desktop) */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-md space-y-md">
          {GALLERY_IMAGES.map((img, i) => (
            <RevealOnScroll key={img.src} delay={i * 60}>
              <div className="rounded-lg-lg break-inside-avoid mb-md shadow-lg-md overflow-hidden group">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={i % 3 === 0 ? 800 : i % 3 === 1 ? 600 : 700}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="w-full h-auto object-cover transition-transform duration-[800ms] ease-out-expo group-hover:scale-[1.04]"
                />
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* CTA */}
        <RevealOnScroll className="text-center mt-3xl">
          <Button variant="secondary" href="/galeria" className="!text-lg-noir !border-lg-noir hover:!text-lg-bordeaux hover:!border-lg-bordeaux">
            Ver galeria completa
          </Button>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
