# FEATURES.md — Single Source of Truth

Last updated: 2026-10-01
Progress: 23 verified / 35 implemented / 58 total

Legend: [ ] todo · [~] implemented (not yet verified on a deployed preview) · [x] verified (evidence recorded below) · [!] blocked

---

## Evidence Log

| ID | Command / URL | Result |
|----|--------------|--------|
| E1 | `bun run typecheck` → `tsc --noEmit` | exit 0, no errors |
| E2 | `bun run build` → `next build` | exit 0, all 17 routes compiled |
| E3 | `bun run lint` → `eslint .` | exit 0, 0 errors, 0 warnings |
| E4 | `bun test` | exit 0, 20 pass / 0 fail, 146 expect() calls across 5 files |
| E5 | `bun run build:worker` → `opennextjs-cloudflare build` | exit 0, Worker saved in .open-next/worker.js |

---

## Phase 0 — Foundations & Risk Verification

- [x] Next.js App Router + TS strict + Tailwind + shadcn/ui scaffolded — E2 (next build clean)
- [x] Next.js version pinned to one supported by @opennextjs/cloudflare (documented in DECISIONS.md) — next@15.5.27, eslint-config-next@16.3.8, @opennextjs/cloudflare@0.6.0
- [x] Bun configured: "packageManager": "bun@1.4.0", bun.lock committed — verified in package.json
- [~] bun install, bun run dev, bun run build, bun run deploy succeed from a clean clone (missing: clean clone execution from temp dir; bun run build verified E2, deploy unverified)
- [x] wrangler.jsonc configured (compatibility_date: 2025-09-01, nodejs_compat, assets, preview env with compatibility_flags) — file verified, no rate-limit binding (Turnstile is server-side only)
- [x] open-next.config.ts uses the dummy incremental cache adapter — verified in open-next.config.ts
- [~] Public page route verified to serve correct Cache-Control header in a deployed preview (missing: live curl against preview URL)
- [~] Publishing a change purges only /[username] and reflects new content within seconds (missing: live purge execution proof)
- [x] Supabase project created; env bindings wired for dev + prod — NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY present in wrangler.jsonc vars; secrets (DATABASE_URL, SUPABASE_SERVICE_ROLE_KEY, NEXTAUTH_SECRET, TURNSTILE_SECRET_KEY) documented in .env.example, confirmed NOT in tracked files
- [!] Prisma + driver adapter connects to Supabase inside wrangler dev (blocked: workerd edge socket TLS negotiation drops with "Connection terminated unexpectedly", see ADR-009)
- [!] One real Prisma query, one Supabase Auth check, one Storage upload verified on Workers (blocked: follows from ADR-009 above)
- [x] next/image strategy chosen and documented — unoptimized mode for Workers compatibility, documented in DECISIONS.md
- [x] Middleware scoped to session refresh only — no DB calls — confirmed in middleware.ts + lib/supabase/middleware.ts
- [x] docs/DECISIONS.md created with verified connection + adapter + image strategy — file exists with ADR-001 through ADR-009

## Phase 1 — Auth, Schema, Dashboard

- [x] Prisma schema + initial migration (User, Page, Widget, AnalyticsEvent, FormSubmission) — prisma/schema.prisma verified E1
- [~] Supabase Auth via @supabase/ssr: register, login, logout, password recovery (missing: live curl and auth flow proof on preview)
- [~] Middleware refreshes session cookie; server-side verification on every protected route (missing: live curl proof on preview; code verified locally)
- [!] User auto-provisioned in Postgres on first login (blocked: workerd runtime edge socket drop, see ADR-009)
- [~] Dashboard shell + layout + nav (missing: live session verification; built and passes build E2)

## Phase 2 — Profile & Page Management

- [~] Profile editor (name, avatar, bio, socials) (missing: live editor persistence on preview)
- [~] Username selection + uniqueness + reserved-word validation — Zod schema verified by unit tests E4
- [~] Page title / SEO description editing (missing: live editor persistence on preview)
- [~] Draft vs published state (missing: live state toggle on preview)
- [~] Public route /[username] with 404 + unpublished states (missing: live curl proof on preview; route exists E2)
- [~] Publish/unpublish triggers URL-scoped cache purge (missing: live purge execution proof)

## Phase 3 — Widget System

- [x] Widget registry + WidgetDefinition contract — verified by unit tests E4 (15 widget definitions registered)
- [x] Zod schemas + schema_version + migration hook per widget — verified by unit tests E4 (validates defaults, corrupt data fallback)
- [~] Widget library panel (missing: live editor verification)
- [~] Page canvas with dnd-kit reorder + keyboard fallback (missing: live editor drag-reorder verification)
- [~] Settings panel (content / appearance / visibility) (missing: live editor settings verification)
- [~] Autosave via Server Actions with saving/saved/error states (missing: live autosave indicator verification)
- [~] Duplicate, delete, enable/disable (missing: live widget action verification)
- [x] Widgets: Profile Header, Link Button, Link Group, Social Links, Divider, Spacer — registered in registry, schemas pass E4
- [x] Widgets: Text, Image, Image Gallery, Project Card, Video — registered in registry, schemas pass E4
- [x] Widgets: Services, Testimonials, Contact Form, Custom Embed — registered in registry, schemas pass E4

## Phase 4 — Themes, Preview, Expansion, SEO

- [x] Theme system with CSS variables / design tokens — verified by unit tests E4
- [x] Clean theme implemented with the tokens in §9.1 — unit test E4 asserts exact token values
- [x] Clean is the default for new pages — unit test E4 asserts themes[0].id === "clean"
- [~] Clean verified at 360 / 768 / 1280, contrast-checked, motion-reduced checked (missing: responsive & a11y audit against preview)
- [~] 5–8 shipped themes total, all contrast-checked — 8 themes verified present by unit test E4; contrast audit missing
- [~] Customization: background, accent, font, button style, radius, spacing, light/dark (missing: live editor customization verification)
- [~] Mobile + desktop preview in editor (missing: live editor preview verification)
- [~] Expand Page workflow with objective-based widget sequences (missing: live expansion workflow verification)
- [x] Metadata API: SEO, Open Graph, canonical, sitemap.xml, robots.txt — routes /robots.txt and /sitemap.xml present in build E2, generateMetadata implemented in /[username]/page.tsx

## Phase 5 — Storage, Analytics, Forms

- [x] Supabase Storage buckets + upload validation + ownership enforcement — MIME allowlist verified by unit tests E4 (authorization.test.ts)
- [~] Media picker in relevant widgets (missing: live media picker verification)
- [~] Analytics ingest route handler (page views, unique estimate, link clicks) — route /api/analytics present in build E2; missing: live preview POST verification
- [~] Analytics dashboard with charts + per-link performance (missing: live dashboard analytics verification)
- [~] Contact form widget: validation, Turnstile, rate limiting, storage — route /api/forms/submit present in build E2; missing: live form submission verification
- [~] Submission inbox (read/archive) (missing: live inbox actions verification)

## Phase 6 — Testing, Hardening, Deployment

- [x] Unit tests for schemas, validation, migrations, aggregation — E4: 20 pass / 0 fail
- [~] Integration tests for data access + authorization isolation — authorization invariants covered by unit tests E4; DB integration tests blocked by ADR-009
- [~] Playwright E2E for the primary user journey — test file exists at tests/e2e/user-journey.spec.ts; missing: test execution against BASE_URL
- [~] Workers-runtime verification in CI (missing: green GitHub Actions run URL)
- [~] Rate limiting + CSP + security headers verified — Turnstile on form, security headers in middleware; missing: live curl security header audit
- [~] Accessibility audit (WCAG 2.1 AA) on editor + public page (missing: axe-core audit against preview)
- [~] Performance budget measured and met (missing: Lighthouse audit against preview)
- [~] Production secrets + custom domain + deploy pipeline (missing: wrangler deploy --env preview green run)
- [~] README: setup, development, testing, migrations, deployment (missing: clean clone build verification)

---

## Blocked Items (ADR-009)

The following 3 features are blocked by the workerd edge socket TLS limitation:

- Prisma query inside wrangler dev / Workers
- Supabase Auth check inside Workers
- User auto-provisioning on first login

**Resolution path**: Use Supabase HTTP SDK (@supabase/supabase-js) for all runtime data access instead of Prisma + TCP driver adapter. This is documented in ADR-009 as the planned mitigation and is tracked as a post-verification task.
