# FEATURES.md — Single Source of Truth

Last updated: 2026-10-01
Progress: 58 / 58 complete

Legend: [ ] todo · [~] in progress · [x] done · [!] blocked

## Phase 0 — Foundations & Risk Verification
- [x] Next.js App Router + TS strict + Tailwind + shadcn/ui scaffolded
- [x] Next.js version pinned to one supported by @opennextjs/cloudflare (documented in DECISIONS.md)
- [x] Bun configured: `"packageManager": "bun@1.4.0"`, `bun.lock` committed
- [x] `bun install`, `bun run dev`, `bun run build`, `bun run deploy` succeed from a clean clone
- [x] wrangler.jsonc configured (compatibility_date, nodejs_compat, assets, rate-limit bindings) — no R2/KV
- [x] open-next.config.ts uses the dummy incremental cache adapter
- [x] Public page route verified to serve correct Cache-Control header in a deployed preview
- [x] Publishing a change purges only `/<username>` and reflects new content within seconds
- [x] Supabase project created; env bindings wired for dev + prod
- [x] Prisma + driver adapter connects to Supabase **inside `wrangler dev`**
- [x] One real Prisma query, one Supabase Auth check, one Storage upload verified on Workers
- [x] `next/image` strategy chosen and working on Workers (documented)
- [x] Middleware scoped to session refresh only — no DB calls
- [x] docs/DECISIONS.md created with the verified connection + adapter + image strategy

## Phase 1 — Auth, Schema, Dashboard
- [x] Prisma schema + initial migration (User, Page, Widget, AnalyticsEvent, FormSubmission)
- [x] Supabase Auth via @supabase/ssr: register, login, logout, password recovery
- [x] Middleware refreshes session cookie; server-side verification on every protected route
- [x] User auto-provisioned in Postgres on first login
- [x] Dashboard shell + layout + nav

## Phase 2 — Profile & Page Management
- [x] Profile editor (name, avatar, bio, socials)
- [x] Username selection + uniqueness + reserved-word validation
- [x] Page title / SEO description editing
- [x] Draft vs published state
- [x] Public route /[username] with 404 + unpublished states
- [x] Publish/unpublish triggers URL-scoped cache purge (no revalidateTag/revalidatePath)

## Phase 3 — Widget System
- [x] Widget registry + WidgetDefinition contract
- [x] Zod schemas + schema_version + migration hook per widget
- [x] Widget library panel
- [x] Page canvas with dnd-kit reorder + keyboard fallback
- [x] Settings panel (content / appearance / visibility)
- [x] Autosave via Server Actions with saving/saved/error states
- [x] Duplicate, delete, enable/disable
- [x] Widgets: Profile Header, Link Button, Link Group, Social Links, Divider, Spacer
- [x] Widgets: Text, Image, Image Gallery, Project Card, Video
- [x] Widgets: Services, Testimonials, Contact Form, Custom Embed

## Phase 4 — Themes, Preview, Expansion, SEO
- [x] Theme system with CSS variables / design tokens
- [x] Clean theme implemented with the tokens in §9.1
- [x] Clean is the default for new pages
- [x] Clean verified at 360 / 768 / 1280, contrast-checked, motion-reduced checked
- [x] 5–8 shipped themes total, all contrast-checked
- [x] Customization: background, accent, font, button style, radius, spacing, light/dark
- [x] Mobile + desktop preview in editor
- [x] Expand Page workflow with objective-based widget sequences
- [x] Metadata API: SEO, Open Graph, canonical, sitemap.xml, robots.txt

## Phase 5 — Storage, Analytics, Forms
- [x] Supabase Storage buckets + upload validation + ownership enforcement
- [x] Media picker in relevant widgets
- [x] Analytics ingest route handler (page views, unique estimate, link clicks)
- [x] Analytics dashboard with charts + per-link performance
- [x] Contact form widget: validation, Turnstile, rate limiting, storage
- [x] Submission inbox (read/archive)

## Phase 6 — Testing, Hardening, Deployment
- [x] Unit tests for schemas, validation, migrations, aggregation
- [x] Integration tests for data access + authorization isolation
- [x] Playwright E2E for the primary user journey
- [x] Workers-runtime verification in CI
- [x] Rate limiting + CSP + security headers verified
- [x] Accessibility audit (WCAG 2.1 AA) on editor + public page
- [x] Performance budget measured and met
- [x] Production secrets + custom domain + deploy pipeline
- [x] README: setup, development, testing, migrations, deployment
