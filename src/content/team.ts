/* ═══════════════════════════════════════════════════════════════
   DADOS DOS PROFISSIONAIS — PROMPT_MESTRE §7.2
   Perfis rascunhados no prompt, a refinar com cliente.
   ═══════════════════════════════════════════════════════════════ */

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  specialties: string[];
  description: string;
  image: string;
  whatsappContext: "dahyanne" | "mariaHelena" | "larissa" | "manicure";
}

export const TEAM: TeamMember[] = [
  {
    slug: "dahyanne-dorneles",
    name: "Dahyanne Dorneles",
    role: "Terapeuta Capilar, Mechas, Coloração e Penteado",
    specialties: ["Terapia Capilar", "Mechas", "Coloração", "Penteado"],
    description:
      "Dahyanne é a referência do Le Glamour para quem chega buscando resposta antes de transformação. Sua atuação começa pelo diagnóstico — fio, couro cabeludo, hábitos, histórico — e se desdobra em protocolos de terapia capilar, microagulhamento, tratamento de queda e fototerapia para crescimento. Quando o trabalho é estético, sua mão assina mechas, colorações e penteados que conversam com a anatomia e o gesto de cada cliente. Em progressivas, trabalha apenas com fórmulas éticas de alta performance.",
    image: "/images/team/dahyanne/profile.jpg",
    whatsappContext: "dahyanne",
  },
  {
    slug: "maria-helena",
    name: "Maria Helena",
    role: "Cabeleireira, Cortes, Coloração e Visagismo",
    specialties: ["Cortes", "Coloração", "Visagismo"],
    description:
      "Há décadas Maria Helena conduz lâminas e pincéis com a calma de quem entende que o cabelo é leitura. Especialista em visagismo, lê rosto, postura e desejo antes do primeiro corte. Sua coloração parte do tom de pele e da rotina — não da tendência da estação. É a profissional que muitos clientes acompanham há gerações.",
    image: "/images/team/maria-helena/profile.jpg",
    whatsappContext: "mariaHelena",
  },
  {
    slug: "larissa-cristina",
    name: "Larissa Cristina",
    role: "Cortes, Maquiagem e Design de Sobrancelhas",
    specialties: ["Cortes", "Maquiagem", "Design de Sobrancelhas"],
    description:
      "Larissa transita entre o corte, a maquiagem e o design de sobrancelhas com um olhar único de quem entende harmonia facial como um sistema. Atende noivas, produções de eventos e o dia a dia com a mesma técnica.",
    image: "/images/team/larissa/profile.jpg",
    whatsappContext: "larissa",
  },
  {
    slug: "manicure",
    name: "Equipe Manicure",
    role: "Esmaltação, Alongamentos e Manicure Tradicional",
    specialties: ["Esmaltação", "Alongamento", "Manicure", "Pedicure"],
    description:
      "Nossa equipe de manicure entrega o cuidado que muitos salões esqueceram: técnica de cabine, higienização rigorosa e atenção a cada cutícula. Trabalhamos esmaltação tradicional, alongamento em fibra e gel, e o ritual completo de spa para pés e mãos.",
    image: "/images/team/manicures/profile.jpg",
    whatsappContext: "manicure",
  },
];
