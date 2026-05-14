import Image from "next/image";
import { Container, Button, Divider } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { BUSINESS, getWhatsAppLink } from "@/content/business";

export const metadata = generatePageMetadata({
  title: `Sobre o ${BUSINESS.name} — Salão Premium em Uberaba/MG`,
  description:
    "Conheça a história do Le Glamour Studio Hair, salão de beleza premium em Uberaba/MG com mais de 30 anos de tradição em terapia capilar, coloração, cortes e visagismo.",
  path: "/sobre",
});

const breadcrumbs = [{ label: "Sobre", href: "/sobre" }];

export default function SobrePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", href: "/" }, { name: "Sobre", href: "/sobre" }])} />

      <InternalHero
        title="Sobre o Le Glamour Studio Hair"
        subtitle="Mais de três décadas refinando um ofício em Uberaba."
        image="/images/salon/salao-completo.jpg"
        imageAlt="Visão geral do interior do Le Glamour Studio Hair"
        breadcrumbs={breadcrumbs}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="max-w-3xl mx-auto space-y-xl font-body text-body-lg text-lg-pearl-dim leading-relaxed">
            <p>
              O Le Glamour Studio Hair nasceu da convicção de que cuidar do cabelo é um ato de leitura —
              antes de qualquer tesoura ou pincel, é preciso entender o fio, o rosto, a rotina e o desejo
              de quem senta na cadeira. Essa convicção guia o salão desde {BUSINESS.foundedYear}, quando
              abriu suas portas no bairro Residencial Estados Unidos, em Uberaba, Minas Gerais.
            </p>

            <p>
              Ao longo de mais de trinta anos, o Le Glamour construiu algo que não se compra em prateleira:
              uma clientela que atravessa gerações. Avós, mães e filhas frequentam o mesmo salão porque
              reconhecem ali uma constância rara — de técnica, de escuta, de resultado. Não é fidelidade por
              hábito; é fidelidade por confiança acumulada.
            </p>

            <div className="relative rounded-lg-lg overflow-hidden my-2xl">
              <Image
                src="/images/salon/interior-empresa.jpg"
                alt="Ambiente interno do Le Glamour — estações de trabalho e área de atendimento"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>

            <p>
              A equipe do Le Glamour não segue tendências por reflexo. Cada profissional estuda, testa e
              adapta técnicas ao contexto real de cada cliente — porque o que funciona em uma passarela de
              Milão nem sempre faz sentido para o dia a dia em Uberaba. É essa calibragem entre o que há de
              mais avançado na área e o que faz sentido prático para cada pessoa que define a atuação do salão.
            </p>

            <h2 className="font-display italic text-h3 text-lg-pearl mt-2xl">
              O que oferecemos
            </h2>

            <p>
              Em terapia capilar, o Le Glamour oferece protocolos completos de diagnóstico, microagulhamento,
              tratamento de queda e fototerapia para crescimento. Cada tratamento começa com avaliação
              detalhada do couro cabeludo e do fio — porque tratar sem diagnosticar é improvisar, e
              improvisar não faz parte do vocabulário deste salão.
            </p>

            <p>
              Em coloração e mechas, a abordagem parte do tom de pele e da rotina de cada cliente — não da
              tendência da estação. Balayage, ombré, mechas tradicionais: a técnica escolhida depende do
              resultado que conversa com a anatomia e o gesto de quem veste o cabelo. Colorações completas
              recebem o mesmo rigor, com mapeamento de subtom e teste de mecha quando necessário.
            </p>

            <p>
              Em cortes, o visagismo guia cada decisão. Formato de rosto, porte, estilo de vida, textura
              do fio — tudo entra na equação antes da primeira tesourada. Em progressivas, o Le Glamour
              trabalha exclusivamente com fórmulas éticas de alta performance, sem formol, priorizando
              a integridade do fio em cada aplicação.
            </p>

            <h2 className="font-display italic text-h3 text-lg-pearl mt-2xl">
              Um espaço pensado para o cuidado
            </h2>

            <p>
              O ambiente do Le Glamour foi desenhado para que cada visita seja uma pausa. Lavatórios
              confortáveis, área de café, estações amplas e iluminação pensada para o trabalho técnico
              e para o conforto visual. Cada detalhe do espaço reflete o mesmo princípio que guia os
              serviços: nada é genérico, tudo tem intenção.
            </p>

            <div className="relative rounded-lg-lg overflow-hidden my-2xl">
              <Image
                src="/images/salon/lavatorios-cafe.jpg"
                alt="Lavatórios e área de café do Le Glamour — espaço planejado para conforto"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>

            <p>
              O salão atende em Uberaba desde {BUSINESS.foundedYear}, no endereço da Rua Padre Leandro,
              311, no Residencial Estados Unidos. Clientes de toda a cidade e região se deslocam até o
              Le Glamour porque sabem que ali o atendimento tem profundidade — não é uma linha de produção
              onde o relógio manda mais que a técnica.
            </p>

            <Divider spacing="md" />

            <div className="text-center">
              <p className="font-display italic text-h3 text-lg-pearl mb-xl">
                &ldquo;{BUSINESS.tagline}&rdquo;
              </p>

              <div className="inline-flex items-center gap-xs border border-lg-graphite px-md py-xs rounded-lg-sm mb-xl">
                <span className="lg-cinzel text-micro text-lg-pearl-dim">
                  Desde {BUSINESS.foundedYear} &middot; {BUSINESS.address.city}/{BUSINESS.address.state}
                </span>
              </div>

              <div className="mt-md">
                <Button
                  variant="primary"
                  href={getWhatsAppLink("default")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  Agendar pelo WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
