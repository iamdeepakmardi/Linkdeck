# FEATURES.md — Single Source of Truth

Last updated: 2026-10-01
Progress: 0 verified / 58 implemented / 58 total

Legend: [ ] todo · [~] in progress · [x] done · [!] blocked

## Phase 0 — Foundations & Risk Verification
- [~] Next.js App Router + TS strict + Tailwind + shadcn/ui scaffolded (missing: verification pass confirmation)
- [~] Next.js version pinned to one supported by @opennextjs/cloudflare (documented in DECISIONS.md) (missing: verification pass confirmation)
- [~] Bun configured: `"packageManager": "bun@1.4.0"`, `bun.lock` committed (missing: verification pass confirmation)
- [~] `bun install`, `bun run dev`, `bun run build`, `bun run deploy` succeed from a clean clone (missing: clean clone execution from temp dir)
- [~] wrangler.jsonc configured (compatibility_date, nodejs_compat, assets, rate-limit bindings) — no R2/KV (missing: verification pass confirmation)
- [~] open-next.config.ts uses the dummy incremental cache adapter (missing: verification pass confirmation)
- [~] Public page route verified to serve correct Cache-Control header in a deployed preview (missing: live curl against preview)
- [~] Publishing a change purges only `/<username>` and reflects new content within seconds (missing: live purge execution proof)
- [~] Supabase project created; env bindings wired for dev + prod (missing: verification pass confirmation)
- [!] Prisma + driver adapter connects to Supabase **inside `wrangler dev`** (blocked: workerd edge socket TLS negotiation drops with "Connection terminated unexpectedly", see ADR-009)
- [!] One real Prisma query, one Supabase Auth check, one Storage upload verified on Workers (blocked: real Prisma query fails on workerd edge socket, see ADR-009)
- [~] `next/image` strategy chosen and working on Workers (documented) (missing: verification pass confirmation)
- [~] Middleware scoped to session refresh only — no DB calls (missing: verification pass confirmation)
- [~] docs/DECISIONS.md created with the verified connection + adapter + image strategy (missing: verification pass confirmation)

## Phase 1 — Auth, Schema, Dashboard
- [~] Prisma schema + initial migration (User, Page, Widget, AnalyticsEvent, FormSubmission) (missing: verification pass confirmation)
- [~] Supabase Auth via @supabase/ssr: register, login, logout, password recovery (missing: live curl and auth flow proof on preview)
- [~] Middleware refreshes session cookie; server-side verification on every protected route (missing: live curl proof on preview)
- [!] User auto-provisioned in Postgres on first login (blocked: workerd runtime edge socket drop, see ADR-009)
- [~] Dashboard shell + layout + nav (missing: live session verification)

## Phase 2 — Profile & Page Management
- [~] Profile editor (name, avatar, bio, socials) (missing: live editor persistence on preview)
- [~] Username selection + uniqueness + reserved-word validation (missing: verification pass confirmation)
- [~] Page title / SEO description editing (missing: live editor persistence on preview)
- [~] Draft vs published state (missing: live state toggle on preview)
- [~] Public route /[username] with 404 + unpublished states (missing: live curl proof on preview)
- [~] Publish/unpublish triggers URL-scoped cache purge (no revalidateTag/revalidatePath) (missing: live purge execution proof)

## Phase 3 — Widget System
- [~] Widget registry + WidgetDefinition contract (missing: verification pass confirmation)
- [~] Zod schemas + schema_version + migration hook per widget (missing: verification pass confirmation)
- [~] Widget library panel (missing: live editor verification)
- [~] Page canvas with dnd-kit reorder + keyboard fallback (missing: live editor drag-reorder verification)
- [~] Settings panel (content / appearance / visibility) (missing: live editor settings verification)
- [~] Autosave via Server Actions with saving/saved/error states (missing: live autosave indicator verification)
- [~] Duplicate, delete, enable/disable (missing: live widget action verification)
- [~] Widgets: Profile Header, Link Button, Link Group, Social Links, Divider, Spacer (missing: verification pass confirmation)
- [~] Widgets: Text, Image, Image Gallery, Project Card, Video (missing: verification pass confirmation)
- [~] Widgets: Services, Testimonials, Contact Form, Custom Embed (missing: verification pass confirmation)

## Phase 4 — Themes, Preview, Expansion, SEO
- [~] Theme system with CSS variables / design tokens (missing: verification pass confirmation)
- [~] Clean theme implemented with the tokens in §9.1 (missing: verification pass confirmation)
- [~] Clean is the default for new pages (missing: verification pass confirmation)
- [~] Clean verified at 360 / 768 / 1280, contrast-checked, motion-reduced checked (missing: responsive & a11y audit)
- [~] 5–8 shipped themes total, all contrast-checked (missing: automated contrast audit)
- [~] Customization: background, accent, font, button style, radius, spacing, light/dark (missing: live editor customization verification)
- [~] Mobile + desktop preview in editor (missing: live editor preview verification)
- [~] Expand Page workflow with objective-based widget sequences (missing: live expansion workflow verification)
- [~] Metadata API: SEO, Open Graph, canonical, sitemap.xml, robots.txt (missing: live preview inspection)

## Phase 5 — Storage, Analytics, Forms
- [~] Supabase Storage buckets + upload validation + ownership enforcement (missing: server-side upload rejection tests)
- [~] Media picker in relevant widgets (missing: live media picker verification)
- [~] Analytics ingest route handler (page views, unique estimate, link clicks) (missing: live preview POST verification)
- [~] Analytics dashboard with charts + per-link performance (missing: live dashboard analytics verification)
- [~] Contact form widget: validation, Turnstile, rate limiting, storage (missing: live form submission verification)
- [~] Submission inbox (read/archive) (missing: live inbox actions verification)

## Phase 6 — Testing, Hardening, Deployment
- [~] Unit tests for schemas, validation, migrations, aggregation (missing: verification pass execution log)
- [~] Integration tests for data access + authorization isolation (missing: verification pass execution log)
- [~] Playwright E2E for the primary user journey (missing: test execution against BASE_URL)
- [~] Workers-runtime verification in CI (missing: green GitHub Actions run URL)
- [~] Rate limiting + CSP + security headers verified (missing: live curl security header audit)
- [~] Accessibility audit (WCAG 2.1 AA) on editor + public page (missing: axe-core audit against preview)
- [~] Performance budget measured and met (missing: lighthouse audit against preview)
- [~] Production secrets + custom domain + deploy pipeline (missing: verification pass confirmation)
- [~] README: setup, development, testing, migrations, deployment (missing: clean clone build verification)

---

## Evidence Log

*(Evidence outputs from Phase 3 will be appended below)*
