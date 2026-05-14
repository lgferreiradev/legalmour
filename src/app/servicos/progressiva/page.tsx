import { Container, Button } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildServiceSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { getWhatsAppLink } from "@/content/business";

export const metadata = generatePageMetadata({
  title: "Progressiva Ética em Uberaba — Alisamento sem Danos | Le Glamour",
  description:
    "Progressiva ética em Uberaba com fórmulas de alta performance sem formol. Alisamento que preserva a estrutura do fio no Le Glamour Studio Hair.",
  path: "/servicos/progressiva",
});

export default function ProgressivaPage() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: "Progressiva Ética",
          description:
            "Alisamento com fórmulas éticas de alta performance, sem danos ao fio, em Uberaba.",
          url: "/servicos/progressiva",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Serviços", href: "/servicos" },
          { name: "Progressiva Ética", href: "/servicos/progressiva" },
        ])}
      />

      <InternalHero
        title="Progressiva Ética em Uberaba"
        subtitle="Alisamento com fórmulas que respeitam o fio e a saúde."
        image="/images/salon/escovas-maquiagens.jpg"
        imageAlt="Progressiva ética no Le Glamour Studio Hair em Uberaba"
        breadcrumbs={[
          { label: "Serviços", href: "/servicos" },
          { label: "Progressiva Ética", href: "/servicos/progressiva" },
        ]}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="font-body text-body-lg text-lg-pearl-dim leading-relaxed space-y-xl">
              <p>
                A progressiva tem má fama por um motivo concreto: durante anos, o mercado usou formol
                em concentrações ilegais para alisar cabelos. O resultado era liso imediato e dano
                cumulativo — quebra, ressecamento, irritação do couro cabeludo e riscos à saúde
                respiratória de quem aplica e de quem recebe. No Le Glamour Studio Hair, em Uberaba,
                a palavra que acompanha a progressiva é &ldquo;ética&rdquo;. Isso significa fórmulas regulamentadas,
                com ativos que alisam sem destruir.
              </p>

              <p>
                As fórmulas utilizadas no Le Glamour substituem o formol por ativos como ácido glioxílico,
                ácido tioglicólico em concentrações controladas e compostos à base de tanino. Cada um desses
                ativos age de forma diferente sobre as pontes de dissulfeto que dão forma ao fio. O ácido
                glioxílico, por exemplo, reorganiza essas pontes sem rompê-las completamente — o que preserva
                a elasticidade natural do cabelo.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Diagnóstico antes da aplicação
              </h2>

              <p>
                Nem todo cabelo pode receber progressiva. Fios que já passaram por descoloração intensa,
                coloração recente com oxidante alto ou tratamentos químicos sobrepostos podem não suportar
                mais uma intervenção sem sofrer ruptura. O Le Glamour avalia a elasticidade do fio, a
                porosidade, o histórico químico e a condição do couro cabeludo antes de aprovar o
                procedimento.
              </p>

              <p>
                Esse filtro protege a cliente. Quando o cabelo não tem estrutura para receber alisamento,
                o profissional indica um ciclo de recuperação antes de prosseguir. Isso pode incluir
                cauterização, reposição de queratina ou tratamento com aminoácidos. A pressa em alisar
                um cabelo debilitado gera resultado inverso: mais dano, mais porosidade, mais frizz.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                O processo de aplicação
              </h2>

              <p>
                A aplicação da progressiva ética segue etapas controladas. Primeiro, lavagem com shampoo
                antirresíduos para abrir a cutícula e remover acúmulos de silicone, óleo e minerais.
                Segundo, secagem parcial até o cabelo ficar úmido — não molhado, não seco. Terceiro,
                aplicação do produto mecha a mecha, com distância de um centímetro da raiz para proteger
                o couro cabeludo.
              </p>

              <p>
                O tempo de pausa depende da fórmula, do tipo de fio e da porosidade. Fios finos e
                porosos processam mais rápido. Fios grossos e resistentes exigem mais tempo. O
                profissional monitora a evolução visualmente e pelo toque — puxando mechas para
                avaliar o grau de alisamento. A remoção do produto acontece no momento exato. Nem
                antes, que deixaria o resultado aquém. Nem depois, que comprometeria a integridade do fio.
              </p>

              <p>
                Após a lavagem, a prancha sela o alisamento. A temperatura é ajustada conforme o tipo
                de fio: entre 180 e 200 graus para fios finos, entre 210 e 230 para fios grossos.
                Cada mecha é passada de forma uniforme, sem pausa prolongada em nenhum ponto, para
                evitar pontos de superaquecimento.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Manutenção e durabilidade
              </h2>

              <p>
                Uma progressiva ética bem aplicada dura entre três e cinco meses, dependendo da
                velocidade de crescimento do cabelo e dos cuidados domiciliares. O Le Glamour orienta
                cada cliente sobre shampoo sem sulfato, condicionador adequado, frequência de lavagem
                e uso de protetor térmico.
              </p>

              <p>
                A água de Uberaba, com alto teor mineral, pode acelerar o desbotamento do alisamento
                e criar depósitos na fibra capilar. O salão recomenda o uso de filtro de chuveiro ou
                enxágue final com água filtrada para prolongar o resultado. Esses cuidados não são
                acessório — são parte do serviço.
              </p>

              <p>
                Progressiva ética não é concessão. É decisão técnica. Alisar sem destruir exige
                fórmula correta, diagnóstico prévio, aplicação monitorada e manutenção orientada.
                No Le Glamour, cada uma dessas etapas recebe a atenção que o procedimento exige.
              </p>
            </div>

            <div className="mt-3xl text-center">
              <Button
                variant="primary"
                href={getWhatsAppLink("progressiva")}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                Agendar Progressiva
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
