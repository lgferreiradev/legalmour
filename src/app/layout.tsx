import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Cinzel } from "next/font/google";
import { Header, Footer, PageTransition, LenisProvider } from "@/components/layout";
import { WhatsAppFloating } from "@/components/widgets";
import { JsonLd } from "@/components/seo";
import { buildHairSalonSchema } from "@/lib/schema";
import { BUSINESS } from "@/content/business";
import { LOCAL_KEYWORDS } from "@/lib/seo";
import "@/styles/globals.css";

/* ── Fontes otimizadas via next/font (preload automático, display: swap) ── */

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

/* ── Metadata padrão — PROMPT_MESTRE §5.3 ── */
export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo-le-glamour.png",
  },
  title: {
    default: "Le Glamour Studio Hair — Salão de Beleza Premium em Uberaba/MG | 30+ Anos",
    template: "%s | Le Glamour Studio Hair",
  },
  description:
    "Salão de beleza premium em Uberaba/MG com mais de 30 anos de tradição. Terapia capilar, coloração, mechas, cortes com visagismo, maquiagem e manicure. Agende pelo WhatsApp.",
  keywords: [...LOCAL_KEYWORDS],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: BUSINESS.url,
    siteName: BUSINESS.name,
    title: "Le Glamour Studio Hair — Salão Premium em Uberaba/MG",
    description:
      "Mais de 30 anos de tradição em beleza. Terapia capilar, coloração, mechas, visagismo, maquiagem e manicure em Uberaba/MG.",
    images: [
      {
        url: "/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Le Glamour Studio Hair — Salão de Beleza Premium em Uberaba",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Glamour Studio Hair — Salão Premium em Uberaba/MG",
    description:
      "Mais de 30 anos de tradição em beleza. Agende pelo WhatsApp.",
    images: ["/images/og/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: BUSINESS.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      dir="ltr"
      className={`${cormorant.variable} ${inter.variable} ${cinzel.variable}`}
    >
      <head>
        {/* JSON-LD HairSalon — presente em toda página (PROMPT_MESTRE §5.2) */}
        <JsonLd data={buildHairSalonSchema()} />
      </head>
      <body className="antialiased">
        <LenisProvider>
          <PageTransition />
          <Header />
          <main id="main-content">
            {children}
          </main>
          <Footer />
          <WhatsAppFloating />
        </LenisProvider>
      </body>
    </html>
  );
}
