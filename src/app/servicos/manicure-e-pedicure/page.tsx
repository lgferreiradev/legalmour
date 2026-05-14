import { Container, Button } from "@/components/ui";
import { InternalHero } from "@/components/sections/InternalHero";
import { JsonLd } from "@/components/seo";
import { buildServiceSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { getWhatsAppLink } from "@/content/business";

export const metadata = generatePageMetadata({
  title: "Manicure e Pedicure em Uberaba — Esmaltação e Alongamento | Le Glamour",
  description:
    "Manicure, pedicure, alongamento em fibra e gel, e spa de mãos e pés em Uberaba no Le Glamour Studio Hair. Cuidado completo com técnica e higiene.",
  path: "/servicos/manicure-e-pedicure",
});

export default function ManicurePedicurePage() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: "Manicure e Pedicure",
          description:
            "Esmaltação, alongamento em fibra e gel, e ritual completo de spa para mãos e pés em Uberaba.",
          url: "/servicos/manicure-e-pedicure",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Serviços", href: "/servicos" },
          { name: "Manicure e Pedicure", href: "/servicos/manicure-e-pedicure" },
        ])}
      />

      <InternalHero
        title="Manicure e Pedicure em Uberaba"
        subtitle="Mãos e pés com técnica, higiene e acabamento preciso."
        image="/images/salon/salao-visao-geral.jpg"
        imageAlt="Serviço de manicure e pedicure no Le Glamour Studio Hair em Uberaba"
        breadcrumbs={[
          { label: "Serviços", href: "/servicos" },
          { label: "Manicure e Pedicure", href: "/servicos/manicure-e-pedicure" },
        ]}
      />

      <section className="lg-section bg-lg-onyx">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="font-body text-body-lg text-lg-pearl-dim leading-relaxed space-y-xl">
              <p>
                Mãos falam antes da voz. Cumprimentam, gesticulam, seguram a xícara de café na reunião.
                Os pés sustentam o corpo inteiro e, mesmo escondidos na maior parte do dia, cobram
                atenção quando negligenciados. No Le Glamour Studio Hair, em Uberaba, manicure e
                pedicure não são serviços secundários — recebem a mesma atenção técnica e o mesmo
                rigor de higiene que qualquer outro procedimento do salão.
              </p>

              <p>
                O processo começa pela esterilização dos instrumentos. Alicates, espátulas e cortadores
                passam por autoclave — o mesmo equipamento usado em ambiente hospitalar. Lixas e palitos
                são descartáveis e abertos na frente da cliente. Esse protocolo não é diferencial.
                É obrigação. Mas o fato de que muitos salões o ignoram torna necessário afirmá-lo.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Esmaltação tradicional
              </h2>

              <p>
                A esmaltação tradicional com esmalte convencional continua sendo a escolha de quem
                prefere trocar a cor com frequência. O Le Glamour trabalha com marcas nacionais e
                importadas que oferecem boa cobertura em duas camadas, secagem rápida e durabilidade
                de cinco a sete dias. A aplicação segue um ritual: remoção de cutícula com espátula
                e alicate, lixamento e modelagem da unha, base protetora, duas camadas de cor e
                extra brilho.
              </p>

              <p>
                A remoção de cutícula no Le Glamour é conservadora. Retira-se o excesso — a pele
                morta que cobre a lúnula — sem agredir a cutícula viva que protege a matriz da
                unha. Essa abordagem evita inflamação, dor e crescimento irregular. Unhas saudáveis
                crescem a partir de uma matriz protegida.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Alongamento em fibra de vidro e gel
              </h2>

              <p>
                O alongamento em fibra de vidro usa uma tela flexível colada sobre a unha natural.
                Sobre essa tela, camadas de gel constroem o comprimento e a forma desejados. A fibra
                dá estrutura. O gel dá acabamento. O resultado é uma unha alongada com aparência
                natural, resistência a impactos e superfície uniforme.
              </p>

              <p>
                O alongamento em gel moldado — sem fibra — utiliza moldes descartáveis para construir
                a extensão diretamente sobre a unha. Essa técnica funciona bem para quem deseja
                comprimento moderado com formato específico: quadrado, bailarina, amêndoa ou
                stiletto. Cada formato muda a proporção visual da mão e dos dedos.
              </p>

              <p>
                A manutenção do alongamento acontece a cada duas ou três semanas. O retoque preenche
                o espaço que cresce entre a cutícula e o gel, mantendo a integridade da estrutura.
                Sem manutenção regular, o peso do alongamento pode deslocar e comprometer a unha natural.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Pedicure e cuidados com os pés
              </h2>

              <p>
                A pedicure no Le Glamour vai além da esmaltação. Inclui esfoliação dos pés com
                produtos específicos para remoção de calosidades, hidratação profunda com cremes
                à base de ureia e manteiga de karité, e massagem nos pés e tornozelos. Essa etapa
                restaura a maciez da pele e alivia a tensão acumulada.
              </p>

              <p>
                Unhas encravadas recebem atenção especial. A profissional avalia o grau de
                encravamento e, quando possível, faz a remoção do espículo sem dor, utilizando
                técnica de corte reto e lixamento das bordas. Casos mais avançados são
                encaminhados para avaliação podológica. O Le Glamour não improvisa em situações
                que exigem especialista.
              </p>

              <h2 className="font-display italic text-h3 text-lg-pearl">
                Spa de mãos e pés
              </h2>

              <p>
                O ritual de spa combina esfoliação, máscara nutritiva, parafina e massagem prolongada.
                As mãos ou os pés são envolvidos em luvas ou botas térmicas que potencializam a
                absorção dos ativos. O resultado é pele macia, unhas fortalecidas e articulações
                relaxadas. Esse serviço é indicado para quem busca cuidado além da estética —
                manutenção da saúde da pele e das unhas com regularidade.
              </p>

              <p>
                No Le Glamour, manicure e pedicure são serviços de precisão. Cada etapa tem propósito,
                cada instrumento tem protocolo, cada cliente recebe atenção individual. As mãos e os
                pés que saem do salão carregam o mesmo padrão de cuidado que define o trabalho do
                Le Glamour em Uberaba há mais de três décadas.
              </p>
            </div>

            <div className="mt-3xl text-center">
              <Button
                variant="primary"
                href={getWhatsAppLink("manicurePedicure")}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                Agendar Manicure e Pedicure
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
