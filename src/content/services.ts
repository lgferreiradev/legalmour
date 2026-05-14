/* ═══════════════════════════════════════════════════════════════
   CATÁLOGO DE SERVIÇOS — PROMPT_MESTRE §4.1.6
   6 categorias-chave do Le Glamour.
   ═══════════════════════════════════════════════════════════════ */

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string; /* Nome do ícone Lucide */
  whatsappContext: keyof typeof import("@/content/business").BUSINESS.whatsapp.messages;
}

export const SERVICES: Service[] = [
  {
    slug: "terapia-capilar",
    title: "Terapia Capilar",
    shortDescription:
      "Diagnóstico, microagulhamento, tratamento de queda e fototerapia para crescimento capilar.",
    icon: "Microscope",
    whatsappContext: "terapiaCapilar",
  },
  {
    slug: "coloracao-e-mechas",
    title: "Coloração e Mechas",
    shortDescription:
      "Mechas, balayage, ombré e coloração sob medida a partir do tom de pele e da rotina.",
    icon: "Palette",
    whatsappContext: "coloracao",
  },
  {
    slug: "cortes-e-visagismo",
    title: "Cortes e Visagismo",
    shortDescription:
      "Cortes pensados a partir de visagismo, formato de rosto e estilo de vida.",
    icon: "Scissors",
    whatsappContext: "cortes",
  },
  {
    slug: "progressiva",
    title: "Progressiva Ética",
    shortDescription:
      "Alisamento com fórmulas éticas de alta performance, sem danos ao fio.",
    icon: "Sparkles",
    whatsappContext: "progressiva",
  },
  {
    slug: "maquiagem-e-sobrancelhas",
    title: "Maquiagem e Sobrancelhas",
    shortDescription:
      "Maquiagem para eventos e dia a dia. Design de sobrancelhas com foco em harmonia facial.",
    icon: "Eye",
    whatsappContext: "maquiagem",
  },
  {
    slug: "manicure-e-pedicure",
    title: "Manicure e Pedicure",
    shortDescription:
      "Esmaltação, alongamento em fibra e gel, e ritual completo de spa para mãos e pés.",
    icon: "Hand",
    whatsappContext: "manicurePedicure",
  },
];
