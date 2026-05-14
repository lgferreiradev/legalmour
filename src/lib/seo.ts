/* ═══════════════════════════════════════════════════════════════
   SEO Helpers — PROMPT_MESTRE §5.3
   Helpers para metadata Next.js (Metadata API).
   ═══════════════════════════════════════════════════════════════ */

import type { Metadata } from "next";
import { BUSINESS } from "@/content/business";

const baseUrl = BUSINESS.url;

interface PageSEOProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
}

/**
 * Gera metadata completo para uma página.
 * Uso: `export const metadata = generatePageMetadata({ ... })`
 */
export function generatePageMetadata({
  title,
  description,
  path,
  ogImage = "/images/og/og-default.jpg",
  noIndex = false,
}: PageSEOProps): Metadata {
  const url = `${baseUrl}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: BUSINESS.name,
      locale: "pt_BR",
      type: "website",
      images: [
        {
          url: `${baseUrl}${ogImage}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}${ogImage}`],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/**
 * Keywords recorrentes para SEO local
 */
export const LOCAL_KEYWORDS = [
  "salão de beleza Uberaba",
  "cabeleireiro Uberaba",
  "hair salon Uberaba",
  "terapia capilar Uberaba",
  "coloração Uberaba",
  "mechas Uberaba",
  "visagismo Uberaba",
  "maquiagem Uberaba",
  "manicure Uberaba",
  "progressiva Uberaba",
  "corte de cabelo Uberaba",
  "salão premium Uberaba MG",
  "Le Glamour Studio Hair",
] as const;
