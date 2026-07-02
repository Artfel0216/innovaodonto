# InnovaOdonto

Landing page profissional para clínica odontológica com mini CRM integrado. Desenvolvida com Next.js 16, Tailwind CSS v4, Framer Motion e TypeScript.

## Stack

| Tecnologia | Versão |
|---|---|
| Next.js | 16.2.10 |
| React | 19.2.4 |
| Tailwind CSS | v4 |
| Framer Motion | ^12.42.2 |
| TypeScript | ^5 |
| Node | 18+ |

## Estrutura

```
src/
├── app/
│   ├── globals.css          # Tailwind v4 + tema (cores, fontes)
│   ├── layout.tsx           # Layout raiz, metadata, JSON-LD (MedicalBusiness)
│   ├── page.tsx             # Landing page — 12 seções
│   ├── sitemap.ts           # Sitemap XML
│   ├── robots.ts            # Robots.txt
│   ├── admin/
│   │   └── page.tsx         # Dashboard de leads (listagem, filtro, status, exclusão)
│   └── api/
│       ├── leads/
│       │   └── route.ts     # POST (criar) + GET (listar)
│       └── leads/[id]/
│           └── route.ts     # PATCH (atualizar status) + DELETE
├── components/
│   ├── Header.tsx           # Nav fixa com menu mobile e link WhatsApp
│   ├── Hero.tsx             # Seção principal com CTA e Framer Motion
│   ├── Differentiators.tsx  # 5 diferenciais com ícones e animação
│   ├── Services.tsx         # 8 serviços com checkmarks animados
│   ├── About.tsx            # Sobre a clínica com imagem Unsplash + stats
│   ├── Testimonials.tsx     # 3 depoimentos com estrelas
│   ├── BeforeAfter.tsx      # 3 casos (antes/depois) com imagens
│   ├── HowItWorks.tsx       # 4 passos do atendimento
│   ├── FAQ.tsx              # 5 perguntas (details/summary)
│   ├── Location.tsx         # Mapa Google, endereço, horários, estacionamento
│   ├── CTA.tsx              # Call-to-action final
│   ├── LeadForm.tsx         # Formulário com glassmorphism, validação, máscara de telefone, Framer Motion
│   ├── WhatsAppButton.tsx   # Botão flutuante com spring animation
│   ├── Footer.tsx           # Footer com links e contato
│   └── ScrollReveal.tsx     # Componente de animação de entrada (useInView)
├── lib/
│   └── lead-storage.ts      # CRUD em JSON (fs)
└── data/
    └── leads.json           # Persistência local (gitignored)
```

## Cores da marca

| Token | Hex | Uso |
|---|---|---|
| `primary` | `#0c4a6e` | Títulos, botões, bg |
| `primary-light` | `#e0f2fe` | Backgrounds de seção |
| `accent` | `#0284c7` | Destaques, links |
| `teal` | `#14b8a6` | CTAs, badges |

Definidas em `app/globals.css` via `@theme inline` do Tailwind v4.

## Funcionalidades

- **Landing page** com 12 seções, navegação âncora e scroll suave
- **Formulário de lead** com validação inline, máscara de telefone, chips de interesse, feedback visual (Framer Motion `AnimatePresence` + `pathLength`)
- **Mini CRM** via API routes (POST/GET/PATCH/DELETE) com persistência em JSON
- **Admin** em `/admin` com listagem, filtro por status, alteração de status, exclusão
- **SEO** — metadata completa (Open Graph, Twitter Cards), JSON-LD (MedicalBusiness), sitemap.xml, robots.txt
- **Acessibilidade** — `aria-hidden` em SVGs decorativos, `aria-label` em botões, `lang="pt-BR"`
- **Performance** — imagens Unsplash com parâmetros de resize, lazy loading, animações GPU-accelerated

## Animações

Zero CSS puro — 100% Framer Motion:
- `ScrollReveal` — fade-in com variantes (up/left/right/scale)
- Componentes com `useInView` + `motion.div` + delays por índice (stagger)
- `LeadForm` — `AnimatePresence` para erros, checkmark com `pathLength`, spring no success state
- `WhatsAppButton` — spring de entrada, `whileHover`, `whileTap`
- `Hero` — fade-up sequencial com cubic-bezier customizado

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Produção
npm run lint     # ESLint
```

## Leads (admin)

Acesse `/admin` após o build. Os leads são salvos em `data/leads.json`.

## Deploy

Compatível com Vercel, Netlify, ou qualquer Node server. Rotas API rodam em server runtime. Páginas estáticas são pré-renderizadas.
