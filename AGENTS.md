# Linkdeck - Engineering & Agent Guidelines

Welcome to **Linkdeck**. This repository contains production-grade Frontend (FE) and Backend (BE) workflows and skills for Antigravity AI agents.

---

## 1. Technical Stack & Architecture

- **Frontend & Fullstack**: Next.js 15+ (App Router, React 19, Server Components, Server Actions).
- **Styling & UI**: Tailwind CSS, shadcn/ui (Radix UI / Base UI primitives), Framer Motion, Lucide icons.
- **Type Safety & Validation**: TypeScript 5.x (strict mode), Zod v3 schemas for end-to-end client/server validation.
- **Database & ORM**: PostgreSQL (Supabase / Neon), Drizzle ORM (`drizzle-kit`, `drizzle-zod`), connection pooling.
- **Edge & Serverless**: Cloudflare Workers / Pages, KV, R2, D1, Queues, Wrangler CLI.
- **Billing & Payments**: Dodo Payments (Merchant of Record, subscription lifecycles, webhook verification).
- **Security**: HTTP-only secure cookies, CSRF protection, constant-time token comparison, input allowlisting, RBAC.

---

## 2. Antigravity Skills Directory (`.agents/skills/`)

The repository is equipped with **21 specialized skills** organized into Frontend, Backend, and Security domains. Antigravity uses progressive disclosure to activate these skills based on prompt intent:

### Frontend (FE) Skills

| Skill | Description & Triggers |
|---|---|
| [`nextjs-developer`](.agents/skills/nextjs-developer/SKILL.md) | Next.js 15 App Router, React 19, Server Components, Server Actions, streaming SSR, metadata/SEO, edge runtime. |
| [`vercel-react-best-practices`](.agents/skills/vercel-react-best-practices/SKILL.md) | 70+ performance rules across 8 categories (eliminating waterfalls, bundle optimization, re-render control). |
| [`vercel-composition-patterns`](.agents/skills/vercel-composition-patterns/SKILL.md) | Scalable React composition patterns, compound components, eliminating boolean prop explosion. |
| [`shadcn-ui`](.agents/skills/shadcn-ui/SKILL.md) | Accessible, modular component integration with Radix/Base UI and Tailwind CSS. |
| [`ui-ux-pro-max`](.agents/skills/ui-ux-pro-max/SKILL.md) | Design intelligence with 50+ styles, 192 product palettes, 74 font pairings, 119 UX guidelines, and micro-interactions. |
| [`frontend-design`](.agents/skills/frontend-design/SKILL.md) | Distinctive, opinionated visual identity; avoids generic AI templates and default aesthetic tropes. |
| [`design-taste-frontend`](.agents/skills/design-taste-frontend/SKILL.md) / [`taste-skill`](.agents/skills/taste-skill/SKILL.md) | Anti-slop frontend engineering, reading the room, high-conversion SaaS hero and landing design. |
| [`awwwards-ui-skill`](.agents/skills/awwwards-ui-skill/SKILL.md) | Awwwards-tier visual execution, WebGL, smooth scrolling, and strict 88/100 UI-Max self-audit. |
| [`web-design-guidelines`](.agents/skills/web-design-guidelines/SKILL.md) | Web Interface Guidelines compliance, WCAG accessibility checks, responsive and UX audits. |
| [`frontend-developer`](.agents/skills/frontend-developer/SKILL.md) | Modern React 19 architecture, client-side state management (Zustand/TanStack Query), responsive layouts. |
| [`seo-keyword-strategist`](.agents/skills/seo-keyword-strategist/SKILL.md) | Search engine optimization, semantic metadata, keyword density, LSI keywords, and content architecture. |

### Backend (BE) & Database Skills

| Skill | Description & Triggers |
|---|---|
| [`backend-architect`](.agents/skills/backend-architect/SKILL.md) | Scalable API design, microservices, distributed systems, REST/GraphQL/gRPC, event streaming, resilience. |
| [`api-designer`](.agents/skills/api-designer/SKILL.md) | RESTful & GraphQL API architecture, OpenAPI 3.1 specifications, resource modeling, versioning, pagination, idempotency. |
| [`drizzle-best-practices`](.agents/skills/drizzle-best-practices/SKILL.md) | Drizzle ORM on PostgreSQL, relations, migrations, query optimization, prepared statements, and drizzle-zod. |
| [`supabase-postgres-best-practices`](.agents/skills/supabase-postgres-best-practices/SKILL.md) | Production Postgres optimization by Supabase: indexing, RLS policies, connection pooling, EXPLAIN analysis. |
| [`cloudflare-developer`](.agents/skills/cloudflare-developer/SKILL.md) | Cloudflare Workers, KV, R2, D1, Queues, Hyperdrive, wrangler configuration, edge performance. |
| [`dodopayments`](.agents/skills/dodopayments/SKILL.md) | Global payment processing, hosted checkouts, customer billing portals, and webhook event handling. |
| [`backend-development-feature-development`](.agents/skills/backend-development-feature-development/SKILL.md) | Orchestrate end-to-end backend feature delivery from discovery to testing and production deployment. |

### Full-Stack, Security & Quality Skills

| Skill | Description & Triggers |
|---|---|
| [`fullstack-guardian`](.agents/skills/fullstack-guardian/SKILL.md) | Unifies Frontend, Backend, and Security across full-stack feature delivery with strict checklists. |
| [`backend-security-coder`](.agents/skills/backend-security-coder/SKILL.md) | Defensive backend programming, OWASP Top 10 mitigation, secure session management, timing-safe crypto. |
| [`auth-security-patterns`](.agents/skills/auth-security-patterns/SKILL.md) | Modern authentication, session cookies, OAuth2/OIDC, RBAC, multi-tenant isolation, CSRF protection. |
| [`end-to-end-type-safety-zod`](.agents/skills/end-to-end-type-safety-zod/SKILL.md) | TypeScript 5 + Zod v3 runtime validation for Route Handlers, Server Actions, and React Hook Form. |

---

## 3. Core Development Principles

1. **Type Safety Across Boundaries**: Never use `any`. Derive types from schemas via `z.infer`. Validate all untrusted input at network boundaries.
2. **Performance First**: Avoid request waterfalls (`Promise.all` or streaming Suspense). Optimize images and bundle sizes. Keep edge CPU under 10ms.
3. **Intentional Aesthetics**: Avoid bland, generated UI defaults. Use custom typography scales, curated palettes, and micro-interactions. Follow the mandatory constraints in [`.agents/rules/design-system.md`](.agents/rules/design-system.md) (token adherence, Instrument Serif display typography, no arbitrary shadows/gradients, 140ms hover transitions).
4. **Security by Default**: Never store access tokens in `localStorage`. Use HTTP-only cookies, constant-time comparisons, and strict tenant-scoped queries.
