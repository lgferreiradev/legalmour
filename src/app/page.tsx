import {
  Hero,
  CredibilityBar,
  AboutPreview,
  TeamPreview,
  ServicesPreview,
  GalleryPreview,
  Testimonials,
  FAQ,
  Location,
  CTAFinal,
} from "@/components/sections";
import { JsonLd } from "@/components/seo";
import { buildFAQSchema } from "@/lib/schema";
import { FAQS } from "@/content/faqs";

/* ── Home — PROMPT_MESTRE §4.1 ──
   Seções na ordem exata da especificação.
   Hero → Credibilidade → Sobre → Equipe → Serviços →
   Galeria → Depoimentos → FAQ → Localização → CTA Final.
   Footer e WhatsApp flutuante são globais (layout.tsx). */

export default function Home() {
  return (
    <>
      {/* Schema FAQPage — PROMPT_MESTRE §5.2 */}
      <JsonLd data={buildFAQSchema(FAQS)} />

      <Hero />
      <CredibilityBar />
      <AboutPreview />
      <TeamPreview />
      <ServicesPreview />
      <GalleryPreview />
      <Testimonials />
      <FAQ />
      <Location />
      <CTAFinal />
    </>
  );
}
