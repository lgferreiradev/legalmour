/* ── Robots dinâmico — PROMPT_MESTRE §5.6 ── */

import type { MetadataRoute } from "next";
import { BUSINESS } from "@/content/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BUSINESS.url}/sitemap.xml`,
  };
}
