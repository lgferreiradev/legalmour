import { Container, Button } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildServiceSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { getWhatsAppLink } from "@/content/business";

export const metadata = generatePageMetadata({
  title: "Maquiagem e Sobrancelhas em Uberaba — Design Facial | Le Glamour",
  description:
    "Maquiagem para eventos e dia a dia em Uberaba. Design de sobrancelhas com foco em harmonia facial no Le Glamour Studio Hair.",
  path: "/servicos/maquiagem-e-sobrancelhas",
});

export default function MaquiagemSobrancelhasPage() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: "Maquiagem e Sobrancelhas",
          description:
            "Maquiagem para eventos e dia a dia. Design de sobrancelhas com foco em harmonia facial em Uberaba.",
          url: "/servicos/maquiagem-e-sobrancelhas",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Serviços", href: "/servicos" },
          { name: "Maquiagem e Sobrancelhas", href: "/servicos/maquiagem-e-sobrancelhas" },
        ])}
      />

      <InternalHero
        title="Maquiagem e Sobrancelhas em Uberaba"
        subtitle="Rosto equilibrado, traços valorizados, nada em excesso."
        image="/images/salon/sobrancelhas.jpg"
        imageAlt="Design de sobrancelhas e maquiagem no Le Glamour Studio Hair em Uberaba"
        breadcrumbs={[
          { label: "Serviços", href: "/servicos" },
          { label: "Maquiagem e Sobrancelhas", href: "/servicos/maquiagem-e-sobrancelhas" },
        ]}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="font-body text-body-lg text-lg-pearl-dim leading-relaxed space-y-xl">
              <p>
                Maquiagem resolve um problema de luz. O rosto tem volumes, sombras e planos — e a
                maquiagem redistribui a forma como a luz incide sobre cada um deles. Iluminar o arco
                do Cupido. Sombrear a lateral do nariz. Definir a maçã do rosto. Cada gesto tem função
                técnica. No Le Glamour Studio Hair, em Uberaba, maquiagem é tratada como leitura facial,
                não como aplicação de produto.
              </p>

              <p>
                O trabalho começa pela pele. Preparação, primer, correção de tom — essas etapas são
                alicerce. Uma base mal escolhida compromete tudo o que vem depois. O Le Glamour avalia
                o subtom da pele — quente, frio ou neutro — e seleciona a base que desaparece no rosto,
                em vez de criar máscara. A cobertura é ajustada conforme a necessidade: leve para pele
                uniforme, média para manchas isoladas, alta para eventos com fotografia.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Maquiagem para eventos
              </h2>

              <p>
                Casamentos, formaturas, aniversários de quinze anos — cada evento tem código visual
                próprio. A maquiagem de noiva exige durabilidade de dez a catorze horas, resistência
                ao calor e às lágrimas, e fotogenia em flash direto e luz natural. Produtos com
                fixação longa, pigmentos com boa cobertura e técnicas de camada garantem que a
                maquiagem da cerimônia chegue intacta à festa.
              </p>

              <p>
                A maquiagem de formatura permite mais ousadia. Olho esfumado com profundidade, glitter
                controlado, lábios em tons mais vivos. Já a maquiagem social pede equilíbrio — valorizar
                sem exagerar, destacar sem pesar. Cada contexto tem regra. No Le Glamour, o briefing
                com a cliente define o evento, a roupa, a iluminação do local e o resultado esperado
                antes de qualquer pincel tocar o rosto.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Maquiagem para o dia a dia
              </h2>

              <p>
                Nem toda maquiagem é para evento. O Le Glamour atende clientes que buscam aprender
                a se maquiar para a rotina — técnicas rápidas, com poucos produtos, que valorizam
                sem exigir trinta minutos diante do espelho. A profissional ensina o passo a passo
                durante a aplicação: como aplicar corretivo sem marcar, como esfumar sombra neutra
                em dois minutos, como escolher o tom de batom que funciona do escritório ao jantar.
              </p>

              <p>
                Esse serviço é consultoria prática. A cliente sai com o rosto feito e com conhecimento
                para reproduzir em casa. Os produtos usados durante a sessão são anotados — marca,
                tom, tipo — para que a cliente possa adquiri-los por conta própria, sem depender
                de memória.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Design de sobrancelhas
              </h2>

              <p>
                A sobrancelha é o elemento que mais transforma o rosto com menos intervenção. Um
                milímetro a mais na espessura muda a expressão. Um grau a mais no ângulo do arco
                altera a percepção de humor — surpresa, seriedade, suavidade. O design de sobrancelhas
                no Le Glamour parte da estrutura óssea, da linha natural de crescimento e da proporção
                entre os terços do rosto.
              </p>

              <p>
                O processo usa medição com paquímetro para definir início, arco e fim da sobrancelha.
                Essa medição respeita a anatomia individual — não replica um formato padronizado.
                A remoção dos fios excedentes é feita com pinça, linha ou cera, conforme a
                sensibilidade e a preferência da cliente. Cada técnica tem vantagem: a pinça oferece
                precisão fio a fio, a linha remove fios finos e velos com rapidez, a cera cobre
                áreas maiores em menos tempo.
              </p>

              <p>
                Sobrancelhas esparsas podem receber preenchimento com henna ou tintura semipermanente.
                A henna deposita cor na pele e no fio, criando efeito de preenchimento que dura de
                sete a quinze dias. A tintura age apenas no fio e dura até quatro semanas. A escolha
                entre uma e outra depende do resultado desejado e da frequência de manutenção que
                a cliente aceita.
              </p>

              <p>
                No Le Glamour, sobrancelha e maquiagem se complementam. O design da sobrancelha define
                a moldura superior do rosto. A maquiagem preenche o restante. Quando os dois serviços
                são feitos juntos, o resultado é uma composição facial coerente — cada elemento no
                lugar certo, com o peso certo.
              </p>
            </div>

            <div className="mt-3xl text-center">
              <Button
                variant="primary"
                href={getWhatsAppLink("maquiagem")}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                Agendar Maquiagem
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
