import { Container, Button } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildServiceSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { getWhatsAppLink } from "@/content/business";

export const metadata = generatePageMetadata({
  title: "Coloração e Mechas em Uberaba — Balayage, Ombré e Cor Sob Medida | Le Glamour",
  description:
    "Coloração, mechas, balayage e ombré em Uberaba no Le Glamour Studio Hair. Cor pensada a partir do tom de pele, rotina e estrutura do fio.",
  path: "/servicos/coloracao-e-mechas",
});

export default function ColoracaoMechasPage() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: "Coloração e Mechas",
          description:
            "Mechas, balayage, ombré e coloração sob medida a partir do tom de pele e da rotina em Uberaba.",
          url: "/servicos/coloracao-e-mechas",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Serviços", href: "/servicos" },
          { name: "Coloração e Mechas", href: "/servicos/coloracao-e-mechas" },
        ])}
      />

      <InternalHero
        title="Coloração e Mechas em Uberaba"
        subtitle="Cor que nasce do tom de pele, não da tendência da estação."
        image="/images/salon/escovas-maquiagens.jpg"
        imageAlt="Processo de coloração e mechas no Le Glamour Studio Hair em Uberaba"
        breadcrumbs={[
          { label: "Serviços", href: "/servicos" },
          { label: "Coloração e Mechas", href: "/servicos/coloracao-e-mechas" },
        ]}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="font-body text-body-lg text-lg-pearl-dim leading-relaxed space-y-xl">
              <p>
                Cor no cabelo funciona como moldura. Se a moldura compete com o quadro, o resultado perde
                harmonia. No Le Glamour Studio Hair, em Uberaba, cada coloração parte de uma leitura do
                tom de pele, da cor dos olhos, da sobrancelha natural e da rotina de manutenção da cliente.
                Essa leitura evita o erro mais comum da coloração: escolher uma cor bonita no catálogo que
                não conversa com o rosto de quem vai usá-la.
              </p>

              <p>
                A equipe trabalha com três grandes famílias de técnica: coloração global, mechas e técnicas
                de mão livre como balayage e ombré. Cada uma resolve um problema diferente. A coloração
                global cobre fios brancos com uniformidade e deposita tom em toda a extensão. As mechas
                criam dimensão e profundidade. O balayage simula o efeito do sol — clareia pontas e
                comprimento com transição suave, sem marcação na raiz.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Mechas e balayage
              </h2>

              <p>
                Mechas tradicionais usam papel-alumínio para isolar as mechas selecionadas. Isso permite
                controle preciso sobre a largura, a quantidade e a altura da clarificação. O resultado é
                um contraste mais definido entre fios claros e fios naturais. Mechas finas criam
                luminosidade discreta; mechas mais grossas geram impacto visual.
              </p>

              <p>
                O balayage dispensa o papel-alumínio. A colorista aplica o produto à mão livre, varrendo
                o pincel sobre as mechas selecionadas. Essa técnica cria uma transição orgânica — sem
                linha de demarcação visível. O crescimento natural fica discreto, o que espaça os
                retoques. Para quem busca praticidade sem abrir mão de cor, o balayage é a técnica mais
                eficiente em custo-benefício.
              </p>

              <p>
                O ombré concentra a clarificação das pontas, mantendo a raiz no tom natural ou em tom
                mais escuro. O degradê pode ser sutil — com diferença de um ou dois tons — ou dramático,
                com contraste forte entre raiz e pontas. Essa técnica funciona bem em cabelos longos e
                médios, onde o comprimento permite a transição gradual.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Proteção da fibra capilar
              </h2>

              <p>
                Toda clarificação envolve abertura de cutícula e remoção de melanina. Esse processo é
                químico e inevitavelmente altera a estrutura do fio. A diferença entre uma descoloração
                bem executada e uma mal feita está no controle do tempo de exposição, na escolha do
                volume do oxidante e no uso de aditivos protetores durante o processo.
              </p>

              <p>
                No Le Glamour, cada etapa de clareamento é monitorada visualmente e pelo toque. O
                produto é removido quando o fio atinge o fundo de clareamento necessário — nem antes,
                nem depois. Após a clarificação, a tonalização deposita o pigmento desejado e sela a
                cutícula. Esse duplo processo — abrir para clarear, fechar para tonalizar — exige
                tempo, paciência e mão treinada.
              </p>

              <p>
                A manutenção domiciliar é parte do serviço. Cada cliente recebe orientação sobre
                frequência de lavagem, temperatura da água, uso de protetor térmico e intervalo
                ideal entre retoques. Coloração bem executada dura mais quando o cuidado em casa
                acompanha o trabalho feito no salão.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Coloração e cobertura de brancos
              </h2>

              <p>
                Fios brancos têm cutícula resistente. A melanina ausente significa que o pigmento
                artificial precisa penetrar mais fundo para fixar. Por isso, a cobertura de brancos
                exige formulação específica — com maior concentração de pigmento e tempo de pausa
                ajustado. No Le Glamour, a coloração para cobertura respeita a proporção de brancos
                de cada cliente. Abaixo de trinta por cento, a abordagem é uma. Acima de cinquenta,
                outra. Não existe receita única.
              </p>

              <p>
                O resultado perseguido é sempre o mesmo: cor que parece natural, que valoriza o
                rosto e que não exige manutenção semanal. Esse equilíbrio entre impacto e praticidade
                define o trabalho de coloração do Le Glamour em Uberaba.
              </p>
            </div>

            <div className="mt-3xl text-center">
              <Button
                variant="primary"
                href={getWhatsAppLink("coloracao")}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                Agendar Coloração
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
