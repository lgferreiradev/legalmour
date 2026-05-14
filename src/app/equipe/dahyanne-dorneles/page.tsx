import { InternalHero } from "@/components/sections/InternalHero";
import { TeamMemberPageContent } from "@/components/sections/TeamMemberPage";
import { JsonLd } from "@/components/seo";
import { buildPersonSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { generatePageMetadata } from "@/lib/seo";
import { TEAM } from "@/content/team";

const member = TEAM.find((m) => m.slug === "dahyanne-dorneles")!;
const relatedMembers = TEAM.filter((m) => m.slug !== member.slug).slice(0, 3);

export const metadata = generatePageMetadata({
  title: `${member.name} — ${member.role} em Uberaba | Le Glamour`,
  description: member.description.slice(0, 155),
  path: `/equipe/${member.slug}`,
});

export default function DahyannePage() {
  return (
    <>
      <JsonLd data={buildPersonSchema({ name: member.name, jobTitle: member.role, description: member.description, image: member.image, url: `/equipe/${member.slug}` })} />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", href: "/" }, { name: "Equipe", href: "/equipe" }, { name: member.name, href: `/equipe/${member.slug}` }])} />

      <InternalHero
        title={member.name}
        subtitle={member.role}
        image="/images/salon/salao-central.jpg"
        imageAlt={`${member.name} no Le Glamour Studio Hair`}
        breadcrumbs={[
          { label: "Equipe", href: "/equipe" },
          { label: member.name, href: `/equipe/${member.slug}` },
        ]}
      />

      <TeamMemberPageContent member={member} relatedMembers={relatedMembers} />
    </>
  );
}
