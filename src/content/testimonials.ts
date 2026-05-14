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
  image?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "depoimento-1",
    author: "Flávia Ramalho Ribeiro",
    text: "Amei conhecer o salão! Foi minha primeira experiência, indicação pós colorimetria pela Izabella Mello, onde a Dayanne me proporcionou externar uma mudança que vinha acontecendo internamente. Atendimento excepcional. Amei o corte de cabelo e o preço justo pela qualidade dos produtos. Sou de Ribeirão Preto e venho a Uberaba para ser atendida por elas pela ética e responsabilidade do salão, super indico!",
    rating: 5,
    isPlaceholder: false,
    image: "/images/reviews/flavia-ramalho.png",
  },
  {
    id: "depoimento-2",
    author: "Larissa Martins",
    text: "Sempre bom atendimento com sintonia. Os serviços são impecáveis, as meninas só usam produtos excelentes. Recomendo!",
    rating: 5,
    isPlaceholder: false,
    image: "/images/reviews/larissa-martins.png",
  },
  {
    id: "depoimento-3",
    author: "Fernanda Morais",
    text: "Muito bom atendimento.",
    rating: 5,
    isPlaceholder: false,
    image: "/images/reviews/fernanda-morais.png",
  },
  {
    id: "depoimento-4",
    author: "Alcione Bononi",
    text: "Atendimento pontual e excelente!",
    rating: 5,
    isPlaceholder: false,
    image: "/images/reviews/alcione-bononi.png",
  },
  {
    id: "depoimento-5",
    author: "Mislene Bento",
    text: "Profissionais de excelência.",
    rating: 5,
    isPlaceholder: false,
    image: "/images/reviews/mislene-bento.png",
  },
];
