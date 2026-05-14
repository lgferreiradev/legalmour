import { Container, Button } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildServiceSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { getWhatsAppLink } from "@/content/business";

export const metadata = generatePageMetadata({
  title: "Terapia Capilar em Uberaba — Diagnóstico e Tratamento de Queda | Le Glamour",
  description:
    "Terapia capilar em Uberaba com diagnóstico por dermatoscopia, microagulhamento, fototerapia e tratamento de queda no Le Glamour Studio Hair. Resultados visíveis.",
  path: "/servicos/terapia-capilar",
});

export default function TerapiaCapilarPage() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: "Terapia Capilar",
          description:
            "Diagnóstico capilar por dermatoscopia, microagulhamento, tratamento de queda e fototerapia para crescimento capilar em Uberaba.",
          url: "/servicos/terapia-capilar",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Serviços", href: "/servicos" },
          { name: "Terapia Capilar", href: "/servicos/terapia-capilar" },
        ])}
      />

      <InternalHero
        title="Terapia Capilar em Uberaba"
        subtitle="Diagnóstico preciso, protocolo sob medida, resultado mensurável."
        image="/images/salon/terapia-capilar.jpg"
        imageAlt="Sessão de terapia capilar no Le Glamour Studio Hair em Uberaba"
        breadcrumbs={[
          { label: "Serviços", href: "/servicos" },
          { label: "Terapia Capilar", href: "/servicos/terapia-capilar" },
        ]}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="font-body text-body-lg text-lg-pearl-dim leading-relaxed space-y-xl">
              <p>
                Queda de cabelo conta uma história. Pode ser hormonal, nutricional, inflamatória ou mecânica.
                Cada fio que cai carrega uma causa — e essa causa precisa de nome antes de receber tratamento.
                No Le Glamour Studio Hair, em Uberaba, terapia capilar começa pelo diagnóstico. Sem ele,
                qualquer protocolo é aposta.
              </p>

              <p>
                A consulta inicial utiliza dermatoscopia capilar: uma câmera de alta ampliação percorre o
                couro cabeludo e registra imagens que revelam miniaturização dos fios, oleosidade excessiva,
                inflamação folicular, descamação e densidade por centímetro quadrado. Esse mapeamento transforma
                impressões vagas em dados objetivos. A cliente vê o que acontece na raiz — literalmente.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Microagulhamento capilar
              </h2>

              <p>
                O microagulhamento capilar usa microagulhas para criar microlesões controladas no couro cabeludo.
                O corpo responde com inflamação reparadora, aumento do fluxo sanguíneo e ativação de fatores de
                crescimento. O resultado é um ambiente folicular mais irrigado, mais nutrido e mais receptivo a
                ativos tópicos. No Le Glamour, o procedimento utiliza equipamento profissional com profundidade
                ajustável — porque o couro cabeludo da região frontal tem espessura diferente da região occipital.
                Cada zona recebe a penetração correta.
              </p>

              <p>
                Entre as sessões de microagulhamento, o protocolo inclui a aplicação de compostos específicos:
                fatores de crescimento, peptídeos bioativos, vitaminas do complexo B e minerais como zinco e
                ferro em formas queladas. Esses ativos penetram com maior eficácia após o microagulhamento,
                aproveitando os microcanais abertos. Não se trata de produtos genéricos. Cada formulação é
                selecionada de acordo com o diagnóstico inicial.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Fototerapia e LED capilar
              </h2>

              <p>
                A fototerapia complementa o protocolo com luz vermelha e infravermelha de baixa intensidade.
                A luz vermelha, no comprimento de onda entre 630 e 670 nanômetros, estimula a atividade
                mitocondrial das células do folículo. A luz infravermelha atinge camadas mais profundas e
                melhora a circulação local. Sessões regulares de fototerapia demonstram aumento de densidade
                capilar em estudos clínicos publicados. No salão, o equipamento de LED é aplicado após a
                limpeza do couro cabeludo, em sessões de vinte a trinta minutos.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Tratamento de queda e afinamento
              </h2>

              <p>
                O afinamento capilar — quando o fio perde diâmetro progressivamente — é sinal de
                miniaturização folicular. Esse processo, comum na alopecia androgenética, exige
                intervenção precoce. Quanto antes o diagnóstico, maior a chance de reverter a
                miniaturização. O Le Glamour trabalha com protocolos que combinam microagulhamento,
                fototerapia, ativos tópicos e orientação sobre rotina capilar domiciliar. A cliente
                recebe um plano de cuidados para casa que complementa o trabalho feito no salão.
              </p>

              <p>
                Em Uberaba, a água dura — rica em cálcio e magnésio — impacta diretamente a saúde do fio.
                O acúmulo mineral endurece a cutícula, reduz a hidratação e pode agravar quadros de queda.
                Por isso, a terapia capilar no Le Glamour inclui avaliação da rotina de lavagem e
                recomendação de filtros ou quelantes quando necessário. Detalhes assim separam um
                tratamento genérico de um protocolo individualizado.
              </p>

              <p>
                Cada sessão é registrada com fotos comparativas. A evolução do tratamento fica documentada,
                permitindo ajustes de protocolo a cada retorno. Terapia capilar não é evento isolado — é
                processo contínuo com etapas claras, prazos realistas e resultados mensuráveis.
              </p>
            </div>

            <div className="mt-3xl text-center">
              <Button
                variant="primary"
                href={getWhatsAppLink("terapiaCapilar")}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                Agendar Terapia Capilar
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
