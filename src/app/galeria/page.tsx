import Image from "next/image";
import { Container } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Galeria — Trabalhos do Le Glamour Studio Hair em Uberaba",
  description:
    "Veja os trabalhos do Le Glamour Studio Hair: colorações, mechas, cortes, penteados, maquiagem e terapia capilar. Salão premium em Uberaba/MG.",
  path: "/galeria",
});

const IMAGES = [
  { src: "/images/salon/interior-empresa.jpg", alt: "Interior premium do Le Glamour Studio Hair" },
  { src: "/images/salon/escovas-maquiagens.jpg", alt: "Estação de escovas e maquiagens" },
  { src: "/images/salon/sala-terapia-capilar.jpg", alt: "Sala de terapia capilar com equipamentos especializados" },
  { src: "/images/salon/lavatorios-cafe.jpg", alt: "Lavatórios e área de café do salão" },
  { src: "/images/salon/penteados-maquiagens-noivas.jpg", alt: "Penteado e maquiagem para noivas" },
  { src: "/images/salon/micro-agulhamento.jpg", alt: "Procedimento de microagulhamento capilar" },
  { src: "/images/salon/sobrancelhas.jpg", alt: "Design de sobrancelhas com técnica de harmonização" },
  { src: "/images/salon/terapia-capilar.jpg", alt: "Sessão de terapia capilar" },
  { src: "/images/salon/salao-completo.jpg", alt: "Visão completa do salão de beleza" },
  { src: "/images/salon/interior.jpg", alt: "Ambiente interno do Le Glamour" },
  { src: "/images/salon/lavatorios-lavagem.jpg", alt: "Lavatórios para lavagem capilar" },
  { src: "/images/salon/area-social.jpg", alt: "Área social do Le Glamour" },
  { src: "/images/salon/salao-visao-geral.jpg", alt: "Visão geral das estações de trabalho" },
  { src: "/images/salon/salao-detalhe.jpg", alt: "Detalhe do ambiente do salão" },
  { src: "/images/salon/salao-central.jpg", alt: "Área central do salão" },
];

export default function GaleriaPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Galeria", href: "/galeria" },
        ])}
      />

      <InternalHero
        title="Galeria"
        subtitle="Ambiente, equipe e resultados que falam por si."
        image="/images/salon/interior-empresa.jpg"
        imageAlt="Interior do Le Glamour Studio Hair"
        breadcrumbs={[{ label: "Galeria", href: "/galeria" }]}
      />

      <section className="lg-section-light">
        <Container>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-md space-y-md">
            {IMAGES.map((img) => (
              <div
                key={img.src}
                className="break-inside-avoid mb-md group relative overflow-hidden rounded-lg-lg bg-lg-pearl-dim shadow-lg-md"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={700}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="w-full h-auto object-cover transition-transform duration-[800ms] ease-out-expo group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[rgba(10,10,11,0.4)] transition-opacity duration-[800ms] ease-out-expo group-hover:opacity-0"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
