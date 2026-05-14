/* ═══════════════════════════════════════════════════════════════
   FAQs — PROMPT_MESTRE §4.1.9
   Perguntas obrigatórias + respostas (a refinar com cliente).
   ═══════════════════════════════════════════════════════════════ */

export interface FAQ {
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    question: "Como funciona o agendamento?",
    answer:
      "O agendamento é feito pelo WhatsApp ou por telefone. Basta enviar uma mensagem com o serviço desejado e a profissional de preferência. Retornamos com os horários disponíveis o mais breve possível.",
  },
  {
    question: "Vocês trabalham com progressiva sem formol?",
    answer:
      "Trabalhamos exclusivamente com fórmulas éticas de alta performance, sem formol. Nossos protocolos de alisamento priorizam a saúde do fio e passam por avaliação técnica antes da aplicação.",
  },
  {
    question: "O que é terapia capilar e quando é indicada?",
    answer:
      "A terapia capilar é um conjunto de tratamentos voltados para a saúde do couro cabeludo e dos fios. Indicamos para casos de queda, afinamento, oleosidade excessiva, quebra e recuperação pós-química. O tratamento começa com um diagnóstico detalhado.",
  },
  {
    question: "Vocês atendem noivas e produções de eventos?",
    answer:
      "Atendemos noivas, madrinhas e produções completas para eventos. Oferecemos pacotes que incluem teste prévio de penteado e maquiagem, para que tudo esteja alinhado no grande dia.",
  },
  {
    question: "Qual a duração média de uma coloração completa?",
    answer:
      "Uma coloração completa leva em média de 2 a 4 horas, dependendo do comprimento do cabelo, do estado dos fios e da técnica aplicada. Mechas e balayage podem levar um pouco mais.",
  },
  {
    question: "Tem estacionamento próximo?",
    answer:
      "A região possui vagas de estacionamento na rua. Consulte-nos para orientações sobre os melhores pontos de parada próximos ao salão.",
  },
  {
    question: "Aceitam cartão, Pix ou parcelamento?",
    answer:
      "Aceitamos pagamento em dinheiro, Pix, cartões de débito e crédito. Consulte-nos sobre condições de parcelamento para procedimentos de maior valor.",
  },
  {
    question: "É necessário marcar com antecedência?",
    answer:
      "Recomendamos agendamento prévio para garantir o melhor horário com a profissional desejada. Em caso de encaixes, entre em contato pelo WhatsApp e verificamos a disponibilidade.",
  },
];
