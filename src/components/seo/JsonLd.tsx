/* ── JSON-LD Script Component ──
   Renderiza structured data como <script type="application/ld+json">.
   Usado em layouts e páginas para injetar schema. */

interface JsonLdProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, any>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
