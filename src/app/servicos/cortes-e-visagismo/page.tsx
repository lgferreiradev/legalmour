import { Container, Button } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildServiceSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { getWhatsAppLink } from "@/content/business";

export const metadata = generatePageMetadata({
  title: "Cortes e Visagismo em Uberaba — Corte Personalizado | Le Glamour",
  description:
    "Cortes com visagismo em Uberaba no Le Glamour Studio Hair. Corte pensado a partir do formato do rosto, tipo de fio e estilo de vida da cliente.",
  path: "/servicos/cortes-e-visagismo",
});

export default function CortesVisagismoPage() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: "Cortes e Visagismo",
          description:
            "Cortes pensados a partir de visagismo, formato de rosto e estilo de vida em Uberaba.",
          url: "/servicos/cortes-e-visagismo",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Serviços", href: "/servicos" },
          { name: "Cortes e Visagismo", href: "/servicos/cortes-e-visagismo" },
        ])}
      />

      <InternalHero
        title="Cortes e Visagismo em Uberaba"
        subtitle="O corte certo começa antes da tesoura — começa na leitura do rosto."
        image="/images/salon/salao-visao-geral.jpg"
        imageAlt="Corte com visagismo no Le Glamour Studio Hair em Uberaba"
        breadcrumbs={[
          { label: "Serviços", href: "/servicos" },
          { label: "Cortes e Visagismo", href: "/servicos/cortes-e-visagismo" },
        ]}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="font-body text-body-lg text-lg-pearl-dim leading-relaxed space-y-xl">
              <p>
                Um corte de cabelo resolve um problema de proporção. O rosto tem formato, volume,
                linhas dominantes — e o cabelo é a moldura que pode equilibrar ou acentuar cada uma
                dessas características. No Le Glamour Studio Hair, em Uberaba, o corte começa com
                visagismo: uma leitura técnica do rosto que antecede qualquer decisão sobre comprimento,
                camadas ou franja.
              </p>

              <p>
                Visagismo não é intuição. É método. O profissional analisa o formato do rosto — oval,
                redondo, quadrado, retangular, triangular, losango — e identifica quais volumes
                favorecem e quais competem com a estrutura óssea. Um rosto redondo, por exemplo,
                ganha definição com cortes que criam verticalidade. Um rosto retangular pede volume
                lateral para compensar o comprimento. Essas decisões são técnicas, mensuráveis e
                replicáveis.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Leitura além do rosto
              </h2>

              <p>
                O formato do rosto é o ponto de partida, não o ponto final. O visagismo no Le Glamour
                considera também o tipo do fio — fino, médio ou grosso —, a densidade capilar — quantos
                fios por centímetro quadrado —, a textura natural — liso, ondulado, cacheado ou crespo —
                e o padrão de crescimento — como o cabelo cai naturalmente, onde forma redemoinhos, para
                qual lado pende.
              </p>

              <p>
                Esses fatores determinam o que é viável. Um corte que funciona em cabelo grosso e denso
                pode não funcionar em cabelo fino e ralo. Um bob que fica impecável em fio liso pode
                precisar de adaptação para fio ondulado. O profissional que ignora essas variáveis
                entrega um corte que funciona no salão e frustra em casa.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Estilo de vida como critério
              </h2>

              <p>
                O Le Glamour faz uma pergunta antes de cortar: como é a rotina da cliente? Quanto
                tempo dedica ao cabelo pela manhã? Usa secador? Prancha? Ou prefere lavar e sair?
                Pratica esporte? Trabalha em ambiente corporativo ou criativo? Essas respostas
                filtram as opções e eliminam cortes que exigem mais manutenção do que a cliente
                está disposta a oferecer.
              </p>

              <p>
                Corte sem esse filtro vira armadilha. A cliente sai do salão com o cabelo alinhado
                pelo profissional, mas no dia seguinte não consegue reproduzir o resultado. Isso não
                é falha da cliente — é falha do corte. Um bom corte se sustenta sozinho, no dia a dia
                real, com os recursos que a pessoa tem em casa.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Técnicas de corte
              </h2>

              <p>
                A equipe do Le Glamour domina cortes com navalha, tesoura a fio e tesoura dentada.
                Cada ferramenta produz um acabamento diferente. A navalha cria pontas mais leves e
                texturizadas. A tesoura a fio oferece precisão de linha. A tesoura dentada remove
                volume sem alterar o comprimento. A escolha da ferramenta depende do resultado
                desejado e das características do fio.
              </p>

              <p>
                Camadas longas criam movimento em cabelos médios e longos. Camadas curtas adicionam
                volume no topo. A franja — cortina, reta, lateral ou desconectada — transforma a
                percepção do rosto inteiro. Cada uma dessas decisões é discutida com a cliente antes
                de qualquer corte. No Le Glamour, a tesoura só toca o cabelo quando o plano está
                definido e aprovado.
              </p>

              <p>
                O corte também prepara o terreno para outros serviços. Uma boa coloração depende
                de um bom corte como base. Mechas ganham movimento quando as camadas estão bem
                distribuídas. Progressiva alisa com mais naturalidade quando o corte respeita o
                caimento natural. O visagismo integra tudo — não é etapa isolada, é fundação.
              </p>

              <p>
                Cada corte no Le Glamour inclui finalização completa: lavagem, secagem e styling
                com orientação sobre como reproduzir o resultado em casa. Esse momento é parte do
                serviço, não cortesia. A cliente sai sabendo exatamente o que fazer com o cabelo
                nos próximos dias.
              </p>
            </div>

            <div className="mt-3xl text-center">
              <Button
                variant="primary"
                href={getWhatsAppLink("cortes")}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                Agendar Corte
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
