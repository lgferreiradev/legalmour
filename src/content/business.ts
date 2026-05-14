/* ═══════════════════════════════════════════════════════════════
   DADOS DO NEGÓCIO — FONTE ÚNICA DE VERDADE (NAP)
   PROMPT_MESTRE §5.1: NAP idêntico ao GBP em todas as ocorrências.
   Importar daqui — nunca hardcodar nome/endereço/telefone.
   ═══════════════════════════════════════════════════════════════ */

export const BUSINESS = {
  name: "Le Glamour Studio Hair",
  tagline: "Há mais de trinta anos não trocamos a paciência pela pressa. É por isso que continuamos sendo o salão de quem volta.",

  /* ── NAP (Name, Address, Phone) — idêntico ao GBP ── */
  address: {
    street: "R. Padre Leandro, 311",
    neighborhood: "Res. Estados Unidos",
    city: "Uberaba",
    state: "MG",
    zip: "38015-340",
    country: "BR",
    full: "R. Padre Leandro, 311 — Res. Estados Unidos, Uberaba — MG, 38015-340",
  },

  phone: {
    display: "(34) 3316-0153",
    e164: "+553433160153",
    tel: "tel:+553433160153",
  },

  whatsapp: {
    number: "+553433160153",
    link: "https://wa.me/553433160153",
    /** Mensagens pré-preenchidas por contexto (PROMPT_MESTRE §10.5) */
    messages: {
      default: "Olá! Vim pelo site e gostaria de mais informações.",
      dahyanne: "Olá! Gostaria de agendar com a Dahyanne.",
      mariaHelena: "Olá! Gostaria de agendar com a Maria Helena.",
      larissa: "Olá! Gostaria de agendar com a Larissa.",
      manicure: "Olá! Gostaria de agendar um horário de manicure.",
      terapiaCapilar: "Olá! Gostaria de saber mais sobre terapia capilar.",
      coloracao: "Olá! Gostaria de informações sobre coloração e mechas.",
      cortes: "Olá! Gostaria de agendar um corte.",
      maquiagem: "Olá! Gostaria de agendar maquiagem/design de sobrancelhas.",
      manicurePedicure: "Olá! Gostaria de agendar manicure/pedicure.",
      progressiva: "Olá! Gostaria de saber mais sobre progressiva.",
    },
  },

  /* ── Links e redes sociais ── */
  domain: "leglamourstudiohair.com.br",
  url: "https://leglamourstudiohair.com.br",

  social: {
    instagram: "[SUBSTITUIR: URL Instagram]",
    facebook: "[SUBSTITUIR: URL Facebook]",
    tiktok: "[SUBSTITUIR: URL TikTok]",
    gbp: "[SUBSTITUIR: URL do Google Business Profile]",
  },

  /* ── Dados adicionais ── */
  foundedYear: "[SUBSTITUIR: ano de fundação]",
  cnpj: "[SUBSTITUIR: CNPJ]",

  openingHours: {
    display: "Ter a Sáb: 08:00–20:00 · Dom e Seg: Fechado",
    structured: [
      {
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "20:00",
      },
    ] as Array<{
      dayOfWeek: string[];
      opens: string;
      closes: string;
    }>,
  },

  geo: {
    latitude: -19.7472,
    longitude: -47.9381,
  },

  priceRange: "$$$",
  category: "Salão de beleza",
  categoryEn: "Hair Salon",
} as const;

/** Gera link WhatsApp com mensagem pré-preenchida */
export function getWhatsAppLink(
  context: keyof typeof BUSINESS.whatsapp.messages = "default"
) {
  const message = BUSINESS.whatsapp.messages[context];
  return `${BUSINESS.whatsapp.link}?text=${encodeURIComponent(message)}`;
}

/** Navegação principal do site */
export const NAV_LINKS = [
  { label: "Sobre", href: "/sobre" },
  { label: "Equipe", href: "/equipe" },
  { label: "Serviços", href: "/servicos" },
  { label: "Galeria", href: "/galeria" },
  { label: "Contato", href: "/contato" },
] as const;
