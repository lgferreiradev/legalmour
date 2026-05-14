/* ═══════════════════════════════════════════════════════════════
   JSON-LD Schema Builders — PROMPT_MESTRE §5.2
   Structured data para SEO local.
   Validar em: https://validator.schema.org/
   ═══════════════════════════════════════════════════════════════ */

import { BUSINESS } from "@/content/business";

/* ── HairSalon (toda página) ── */
export function buildHairSalonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "name": BUSINESS.name,
    "image": `${BUSINESS.url}/images/og/og-default.jpg`,
    "@id": BUSINESS.url,
    "url": BUSINESS.url,
    "telephone": BUSINESS.phone.e164,
    "priceRange": BUSINESS.priceRange,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": `${BUSINESS.address.street} - ${BUSINESS.address.neighborhood}`,
      "addressLocality": BUSINESS.address.city,
      "addressRegion": BUSINESS.address.state,
      "postalCode": BUSINESS.address.zip,
      "addressCountry": BUSINESS.address.country,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": BUSINESS.geo.latitude,
      "longitude": BUSINESS.geo.longitude,
    },
    "openingHoursSpecification": BUSINESS.openingHours.structured.length > 0
      ? BUSINESS.openingHours.structured.map((h) => ({
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": h.dayOfWeek,
          "opens": h.opens,
          "closes": h.closes,
        }))
      : undefined,
    "sameAs": Object.values(BUSINESS.social).filter(
      (v) => !v.startsWith("[")
    ),
    "areaServed": {
      "@type": "City",
      "name": BUSINESS.address.city,
    },
  };
}

/* ── FAQPage (home, seção FAQ) ── */
export function buildFAQSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };
}

/* ── Person (página de profissional) ── */
export function buildPersonSchema(person: {
  name: string;
  jobTitle: string;
  description: string;
  image?: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": person.name,
    "jobTitle": person.jobTitle,
    "description": person.description,
    "image": person.image ? `${BUSINESS.url}${person.image}` : undefined,
    "url": `${BUSINESS.url}${person.url}`,
    "worksFor": {
      "@type": "HairSalon",
      "name": BUSINESS.name,
      "@id": BUSINESS.url,
    },
  };
}

/* ── Service (página de serviço) ── */
export function buildServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.description,
    "url": `${BUSINESS.url}${service.url}`,
    "image": service.image ? `${BUSINESS.url}${service.image}` : undefined,
    "provider": {
      "@type": "HairSalon",
      "name": BUSINESS.name,
      "@id": BUSINESS.url,
    },
    "areaServed": {
      "@type": "City",
      "name": BUSINESS.address.city,
    },
  };
}

/* ── BreadcrumbList (toda página interna) ── */
export function buildBreadcrumbSchema(
  items: Array<{ name: string; href: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${BUSINESS.url}${item.href}`,
    })),
  };
}

/* ── Review (seção depoimentos) ── */
export function buildReviewSchema(
  reviews: Array<{
    author: string;
    reviewBody: string;
    ratingValue: number;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "name": BUSINESS.name,
    "@id": BUSINESS.url,
    "review": reviews.map((r) => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": r.author,
      },
      "reviewBody": r.reviewBody,
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": r.ratingValue,
        "bestRating": 5,
      },
    })),
  };
}
