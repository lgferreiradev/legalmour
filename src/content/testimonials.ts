/* ═══════════════════════════════════════════════════════════════
   DEPOIMENTOS — PROMPT_MESTRE §4.1.8
   Placeholders até que depoimentos reais sejam fornecidos.
   NUNCA inventar depoimentos (PROMPT_MESTRE §0.6).
   ═══════════════════════════════════════════════════════════════ */

export interface Testimonial {
  id: string;
  author: string;
  text: string;
  rating: number;
  isPlaceholder: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "depoimento-1",
    author: "[SUBSTITUIR: nome do cliente 1]",
    text: "[SUBSTITUIR: depoimento real do Google Reviews — cliente 1]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "depoimento-2",
    author: "[SUBSTITUIR: nome do cliente 2]",
    text: "[SUBSTITUIR: depoimento real do Google Reviews — cliente 2]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "depoimento-3",
    author: "[SUBSTITUIR: nome do cliente 3]",
    text: "[SUBSTITUIR: depoimento real do Google Reviews — cliente 3]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "depoimento-4",
    author: "[SUBSTITUIR: nome do cliente 4]",
    text: "[SUBSTITUIR: depoimento real do Google Reviews — cliente 4]",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "depoimento-5",
    author: "[SUBSTITUIR: nome do cliente 5]",
    text: "[SUBSTITUIR: depoimento real do Google Reviews — cliente 5]",
    rating: 5,
    isPlaceholder: true,
  },
];
