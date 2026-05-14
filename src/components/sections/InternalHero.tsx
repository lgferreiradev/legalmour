"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { RevealOnScroll } from "@/components/animations";
import { ChevronRight } from "lucide-react";

/* ── Hero Interno — PROMPT_MESTRE §4.2 ──
   Hero menor (50vh), foto + título Cormorant + breadcrumb.
   Reutilizado em todas as páginas internas. */

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface InternalHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbItem[];
}

export function InternalHero({
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
}: InternalHeroProps) {
  return (
    <section className="relative min-h-[50vh] flex items-end overflow-hidden">
      {/* Foto de fundo */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlays */}
      <div aria-hidden="true" className="absolute inset-0 bg-lg-noir/60" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-lg-noir via-transparent to-transparent" />

      {/* Conteúdo */}
      <Container className="relative z-10 pb-3xl pt-4xl">
        <RevealOnScroll>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-lg">
            <ol className="flex items-center gap-1 flex-wrap font-body text-small text-lg-pearl-dim">
              <li>
                <Link href="/" className="hover:text-lg-pearl transition-colors duration-fast">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((item, i) => (
                <li key={item.href} className="flex items-center gap-1">
                  <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  {i === breadcrumbs.length - 1 ? (
                    <span className="text-lg-pearl" aria-current="page">
                      {item.label}
                    </span>
                  ) : (
                    <Link href={item.href} className="hover:text-lg-pearl transition-colors duration-fast">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Título */}
          <h1 className="font-display italic text-h1 text-lg-pearl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-md font-body text-body-lg text-lg-pearl-dim max-w-2xl">
              {subtitle}
            </p>
          )}
        </RevealOnScroll>
      </Container>
    </section>
  );
}
