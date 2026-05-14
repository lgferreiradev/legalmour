# Le Glamour Studio Hair — Website Institucional

Site institucional premium do Le Glamour Studio Hair, salao de beleza com 30+ anos de tradicao em Uberaba/MG. Foco em vitrine de marca + funil de conversao via WhatsApp.

## Stack

- **Next.js 15** (App Router, TypeScript strict)
- **Tailwind CSS 3.4** com Design System customizado
- **Framer Motion** + **GSAP** (animacoes)
- **Lenis** (smooth scroll)
- **lucide-react** (icones)

## Setup

```bash
npm install
npm run dev
```

> **Nota SSL local**: Se houver erro de certificado ao baixar fontes do Google, use:
> ```bash
> NODE_TLS_REJECT_UNAUTHORIZED=0 npm run dev
> ```

## Scripts

| Comando | Descricao |
|---------|-----------|
| `npm run dev` | Dev server em localhost:3000 |
| `npm run build` | Build de producao (static export) |
| `npm run start` | Serve o build localmente |
| `npm run lint` | ESLint |

## Estrutura

```
src/
  app/                    # Rotas (App Router)
    page.tsx              # Home (10 secoes)
    sobre/                # Pagina institucional
    equipe/               # Listagem + 4 paginas individuais
    servicos/             # Listagem + 6 paginas individuais
    galeria/              # Galeria masonry
    contato/              # Canais de contato + mapa
    not-found.tsx         # 404 customizado
    layout.tsx            # Root layout (fonts, metadata, schema)
    sitemap.ts            # Sitemap automatico
    robots.ts             # robots.txt
  components/
    ui/                   # Primitivos (Button, Card, Input, Badge, etc.)
    layout/               # Header, Footer, PageTransition, LenisProvider
    sections/             # Secoes reutilizaveis (Hero, FAQ, Location, etc.)
    animations/           # RevealOnScroll, MagneticButton, ImageHover, etc.
    widgets/              # WhatsAppFloating
    seo/                  # JsonLd
  content/                # Dados centralizados (SINGLE SOURCE OF TRUTH)
    business.ts           # NAP, telefone, WhatsApp, redes, horarios
    team.ts               # Profissionais
    services.ts           # Servicos
    faqs.ts               # Perguntas frequentes
    testimonials.ts       # Depoimentos
  hooks/                  # useLenis, useReducedMotion
  lib/                    # utils (cn), schema builders, seo helpers
  styles/                 # tokens.css (custom properties), globals.css
```

## Como atualizar conteudo

### Adicionar um servico

1. Adicione o objeto em `src/content/services.ts`
2. Crie `src/app/servicos/[slug]/page.tsx` seguindo o padrao dos existentes
3. Adicione a rota em `src/app/sitemap.ts`

### Adicionar um profissional

1. Adicione o objeto em `src/content/team.ts`
2. Crie `src/app/equipe/[slug]/page.tsx` seguindo o padrao dos existentes
3. Adicione a mensagem de WhatsApp em `src/content/business.ts` (objeto `whatsapp.messages`)
4. Adicione a rota em `src/app/sitemap.ts`

### Atualizar depoimentos

Edite `src/content/testimonials.ts`. Remova `isPlaceholder: true` ao substituir por depoimentos reais.

### Atualizar NAP (nome, endereco, telefone)

Edite APENAS `src/content/business.ts`. Todas as paginas consomem desse arquivo.

## Pendencias (SUBSTITUIR)

Itens marcados com `[SUBSTITUIR: ...]` no codigo que precisam de dados reais do cliente:

| Arquivo | O que falta |
|---------|-------------|
| `business.ts` | CNPJ, horarios de funcionamento, URLs do Instagram/Facebook/Google Business |
| `testimonials.ts` | 5 depoimentos reais (nomes, textos, notas) |

## Deploy

O site e 100% estatico (todas as 22 paginas sao pre-renderizadas). Pode ser hospedado em:

- **Vercel** (recomendado): `npx vercel`
- **Netlify**: Conectar repo, build command `npm run build`, publish `.next`
- **Qualquer hosting estatico**: Usar `output: 'export'` no next.config.ts e servir a pasta `out/`

## Requisitos atendidos

- Mobile-first, responsivo (375px ate 1440px+)
- WCAG AA (focus-visible, aria, skip link, prefers-reduced-motion)
- Schema.org: HairSalon, FAQPage, Person, Service, BreadcrumbList
- Lighthouse: estrutura otimizada para score 90+
- First Load JS: home 179KB, internas 168-170KB
- Sitemap + robots.txt automaticos
- Canonical URLs em todas as paginas
