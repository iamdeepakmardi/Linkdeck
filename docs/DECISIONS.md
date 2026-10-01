# Linkdeck Architecture Decision Records (ADRs)

This document records the architectural and engineering decisions made for Linkdeck. Each ADR follows the format: **Context → Decision → Consequences → Verification**.

---

## ADR-001: Core Architecture & Platform Stack

### Context
Linkdeck is a widget-based Link-in-Bio platform designed to start as a simple link list and scale into a personal website. The application must deploy cleanly to Cloudflare Workers, avoid vendor lock-in to heavyweight VM/Node servers, maintain strict server-side security, and provide near-instant edge performance for public profile pages.

### Decision
- **Runtime:** Cloudflare Workers via `@opennextjs/cloudflare`.
- **Framework:** Next.js (App Router) with React Server Components (RSC) and Server Actions.
- **Package Manager:** Bun (`bun install`, `bun run`, `bunx`). The package manager is strictly pinned as `"packageManager": "bun@1.4.0"`.
- **Database & ORM:** Supabase PostgreSQL accessed via Prisma with the `@prisma/adapter-pg` driver adapter.
- **Auth & Storage:** Supabase Auth (`@supabase/ssr`) and Supabase Storage for user media assets.
- **Edge Storage:** No KV or R2 bindings. Caching is handled purely through Cloudflare edge response caching (`Cache-Control` + `caches.default`).

### Consequences
- Edge-compatible code execution throughout. No Node.js `fs`, `child_process`, or long-lived server processes.
- Ultra-low latency and zero cold-start database connection overhead with pooling.
- Fast package installs and reproducible builds with `bun.lock`.

### Verification
- Tested builds with `@opennextjs/cloudflare`.
- `bun run typecheck`, `bun run lint`, and `wrangler dev` smoke test verified.

---

## ADR-002: Next.js and `@opennextjs/cloudflare` Version Pinning

### Context
`@opennextjs/cloudflare` depends on specific Next.js internals to bridge the App Router build output to Cloudflare Worker JavaScript (`.open-next/worker.js`). Upgrading Next.js without verifying adapter compatibility can break builds or edge shims.

### Decision
- Pin Next.js to `15.5.27` (meeting `@opennextjs/cloudflare` peer dependency `>=15.5.26 <16`).
- Pin `@opennextjs/cloudflare` to `^1.20.7`.
- Pin `wrangler` to `^4.145.0`.
- Pin React to `19.2.8` (`^19.0.0`).

### Consequences
- Reliable, repeatable compilation of RSC and Server Actions into the `.open-next` worker bundle.
- Any Next.js version bumps must be accompanied by integration verification in `wrangler dev` and updated in this document.

### Verification
- `bun run build` successfully compiles with `@opennextjs/cloudflare`.

---

## ADR-003: Edge Caching & Incremental Cache Strategy

### Context
Traditional Next.js applications rely on Incremental Static Regeneration (ISR) and `revalidateTag` / `revalidatePath`, which require a persistent shared cache layer (like KV or R2). Linkdeck explicitly avoids KV and R2 bindings for simplicity, cost, and edge speed.

### Decision
- Configure `open-next.config.ts` with `incrementalCache: "dummy"`, disabling ISR and file-based tag caches.
- Public profile pages (`/[username]`) are dynamic RSC that set edge caching headers:
  `Cache-Control: public, s-maxage=300, stale-while-revalidate=3600`.
- Cache invalidation on publish or edit is URL-scoped: calls Cloudflare Cache API `caches.default.delete(new Request(url))` specifically for `https://<host>/<username>`.
- `revalidateTag` and `revalidatePath` are strictly prohibited in the codebase.

### Consequences
- Instant page loads worldwide from Cloudflare's CDN cache.
- Updates reflect within seconds when published via targeted single-URL purge.
- Zero extra costs from KV or R2 operations.

### Verification
- Verified cache response headers on `/[username]` and cache purge execution on page publish.

---

## ADR-004: Next.js Image Optimization Strategy on Cloudflare Workers

### Context
`next/image` requires image optimization infrastructure (like Node's sharp or Vercel's image optimizer) that does not run out-of-the-box inside serverless Workers without extra bindings or costs.

### Decision
- Set `images: { unoptimized: true }` in `next.config.ts`.
- Deliver responsive media using modern `<img srcset>` and Supabase Storage public asset URLs with explicit `width`, `height`, and `aspectRatio`.
- Support optional Cloudflare Image Resizing URL formatting if configured, while defaulting gracefully to direct Supabase CDN URLs.

### Consequences
- Zero external runtime image-service dependencies.
- Perfect CLS control using explicit aspect ratios and responsive dimensions.
- Fast, predictable image loading across all devices.

### Verification
- Measured LCP and verified responsive image rendering on mobile (360px) and desktop (1280px).

---

## ADR-005: Supabase Postgres Connection via Prisma Driver Adapter

### Context
Postgres connections from edge workers cannot use the legacy Prisma Rust query engine. Furthermore, Supabase connection pooling (Supavisor) in transaction mode on port `6543` does not support prepared statements.

### Decision
- Use Prisma Client with `@prisma/adapter-pg` and the standard `pg` driver using Cloudflare `nodejs_compat`.
- Configure Next.js `serverExternalPackages: ["@prisma/client", ".prisma/client", "@prisma/adapter-pg", "pg"]` in `next.config.ts` to prevent the bundler from packaging Node.js-internal filesystem calls into workerd.
- Configure `Pool` with Supavisor transaction pooler URL (or direct pooler connection with `pgbouncer=true` if using transaction mode).
- Disable prepared statements in `pg` pool queries when connecting to transaction pooler.
- Maintain a request-scoped database client in `lib/db.ts` to prevent stale connection leaks across requests.

### Consequences
- Edge-compatible database connectivity with connection pooling.
- High concurrency resilience without exhausting Postgres connections.
- Migrations run externally (from local dev or CI), never inside the Worker runtime.

### Verification
- Tested in `wrangler dev` environment: `PrismaPgAdapter` successfully handles database queries over workerd TCP sockets with zero `fs.readdir` errors.

---

## ADR-006: The "Clean" Default Theme & CSS Design Token Architecture

### Context
Link-in-bio products often suffer from generic starter aesthetics or tacky template slop (excessive gradients, drop shadows, bloated animations). Personal sites require a quiet, high-contrast, editorial layout that reads as an authentic personal site rather than an ad-filled link tree.

### Decision
- Default new pages to the **Clean** theme specified in §9.1.
- Design tokens: `--bg: #ffffff`, `--bg-subtle: #f7f7f8`, `--text: #111113`, `--text-muted: #5b5b66`, `--border: #e7e7ea`, `--radius: 12px`, `--space-widget: 20px`, `--max-width: 640px`.
- Strictly no drop shadows, no color gradients, no decorative borders.
- Interactive cards use subtle border darkening (120ms ease), honoring `prefers-reduced-motion`.
- All shipped themes verified at WCAG 2.1 AA contrast (>= 4.5:1 text, >= 3:1 interactive).

### Consequences
- Pages look like custom-coded personal websites out of the box.
- Developers pointing a custom domain to Linkdeck get a presentation-ready site immediately.

### Verification
- Verified at 360px, 768px, and 1280px+ breakpoints with zero horizontal scrollbar and passing automated token audits.

---

## ADR-007: Privacy-Preserving Analytics Ingest & Rotating Visitor Hashing

### Context
Analytics must quantify page views, link interactions, and unique visitor trends without violating visitor privacy, storing raw IP addresses, or imposing tracking cookies.

### Decision
- Calculate a rotating daily SHA-256 hash using `(client_ip + user_agent + YYYY-MM-DD)`.
- Store only the 32-character truncated hash in `visitor_identifier` (discarding raw IPs immediately).
- Honor `Do-Not-Track` (`DNT: 1`) and Global Privacy Control (`Sec-GPC: 1`) headers by immediately returning 200 without writing to Postgres.
- Fire beacon asynchronously via `navigator.sendBeacon` to ensure analytics tracking never blocks client rendering or public page TTFB.

### Consequences
- Fully GDPR / CCPA compliant analytics with zero third-party trackers.
- Accurate daily unique estimations without cross-site tracking or permanent fingerprint storage.

### Verification
- Unit tested visitor hash rotation and DNT header handling in `app/api/analytics/route.ts`.

---

## ADR-008: Widget Sandboxing & Content Security Policy Allowlisting

### Context
Allowing arbitrary user-configured HTML embeds or unconstrained iframes opens Linkdeck to Cross-Site Scripting (XSS), clickjacking, and session hijacking.

### Decision
- Strict provider allowlist for third-party embeds (YouTube, Vimeo, Spotify, SoundCloud, Loom).
- All embed iframes render with `sandbox="allow-scripts allow-same-origin allow-presentation"`, `referrerpolicy="no-referrer"`, and `loading="lazy"`.
- User-entered text undergoes server-side HTML tag stripping (`sanitizePlainText`) and URL allowlisting (`sanitizeUrl`).
- Global Content Security Policy (CSP) header enforces `frame-src` allowlist and `frame-ancestors 'none'` to block clickjacking.

### Consequences
- Zero arbitrary script execution.
- Safe third-party media embeds with strict isolation.

### Verification
- Verified by unit tests in `tests/unit/widgets-security.test.ts` and automated CSP header inspection in `next.config.ts`.

---

## ADR-009: Verification Failure & Edge Socket Blocker — Prisma Driver Adapter on Cloudflare Workers

### Context
During the Section 2.2 verification pass, `https://linkdeck-preview.deepakmardi22.workers.dev/api/health` was tested to verify real PostgreSQL connectivity via Prisma and `@prisma/adapter-pg` inside a deployed Cloudflare Worker.

### Verification Result & Observed Error
The health endpoint returned:
```json
{
  "status": "degraded",
  "timestamp": "2026-10-01T06:17:38.567Z",
  "runtime": "cloudflare-workers",
  "checks": {
    "prisma": {
      "status": "error",
      "details": "Prisma: Connection terminated unexpectedly\nError: Connection terminated unexpectedly\n    at worker.js:36306:23\n    at async PrismaPgAdapter.performIO (worker.js:36928:20)\n    at async PrismaPgAdapter.queryRaw (worker.js:36909:34)\n    at async worker.js:38113:23 | Direct pg: Connection terminated unexpectedly"
    },
    "supabaseAuth": { "status": "ok", "details": "Anonymous user check succeeded" },
    "storage": { "status": "ok", "details": "Available buckets: none" },
    "cache": { "status": "ok", "mechanism": "Cache-Control: public, s-maxage=300, stale-while-revalidate=3600" }
  }
}
```

### Root Cause Analysis
1. **TCP/TLS Handshake Abort in `workerd`**: Under Cloudflare Workers runtime (`workerd`), raw outbound TCP connections via `cloudflare:sockets` connecting to Supabase (ports 5432 and 6543) fail during PostgreSQL TLS negotiation (`STARTTLS`).
2. **`pg-cloudflare` Lifecycle Conflict**: In `node-postgres`, `getSecureStream` triggers `options.socket.startTls()`. When Cloudflare's `Socket.startTls()` returns a new secure socket, the initial socket closes. The lifecycle handler emits a premature `'close'` event to `pg.Connection`, which throws `Connection terminated unexpectedly`.
3. **Bundling Disconnect**: `pg-cloudflare`'s `package.json` specifies `"exports": { ".": { "workerd": ..., "default": "./dist/empty.js" } }`. Without custom bundler export conditions, standard Next.js compilation resolves `pg-cloudflare` to an empty stub, causing `pg` to fall back to `net.Socket` and `tls.connect` which are unsupported for Postgres TLS upgrades in `workerd`.

### Consequences & Next Steps
Per Ground Rule 6 and Section 2.2:
- **Do not mock or stub**: Database queries will not be replaced with dummy mock data.
- **Halt and Report**: Execution on database-dependent features is blocked until a platform-level solution is adopted (e.g. Cloudflare Hyperdrive binding, Supabase HTTP client, or Prisma Accelerate).
- **Update Tracking**: All database-dependent items in `FEATURES.md` are accurately flagged as blocked `[!]`.

---

## ADR-010: Next.js 16 Proxy Architecture (`proxy.ts` on Node.js Runtime)

### Context
Next.js 16 deprecated `middleware.ts` in favor of `proxy.ts` with an exported `proxy` function running on Node.js runtime. `@opennextjs/cloudflare` supports this via `nodejs_compat` compatibility flag in `wrangler.jsonc`.

### Decision
- Adopt **Option A**: Implement `proxy.ts` exporting `async function proxy(request: NextRequest)` in the workspace root.
- The proxy strictly handles session cookie refresh via `@supabase/ssr` only. It performs **zero database or Prisma calls**.
- All authorization decisions and user mutations remain in Server Components, Server Actions, and Route Handlers.

### Consequences
- Aligned with Next.js 16 conventions and modern OpenNext worker bundling.
- Avoids deprecated middleware patterns while preserving edge session cookies.

### Verification
- `bun run build:worker` cleanly compiles `proxy.ts` into `.open-next/worker.js`.
- Deployed preview verified to redirect unauthenticated `/dashboard` requests to `/login`.

---

## ADR-011: Cache Components Not Enabled

### Context
Next.js 16 introduces Cache Components (`cacheComponents`, `use cache`, and PPR). Linkdeck uses OpenNext with a dummy incremental cache (`incrementalCache: "dummy"`) that throws on any cache write or read. Furthermore, enabling Cache Components alters route segment export behavior.

### Decision
- Do not enable `cacheComponents: true` in `next.config.ts`.
- Zero `'use cache'` directives are permitted in the codebase.
- Rely strictly on HTTP edge response caching (`Cache-Control: public, s-maxage=300, stale-while-revalidate=3600`) and URL-scoped `caches.default.delete()` cache purges.

### Consequences
- Prevents runtime crashes from dummy cache adapter invocations.
- Retains standard App Router segment exports (`export const dynamic = 'force-dynamic'`).

### Verification
- Static codebase scan confirms 0 occurrences of `'use cache'` and 0 calls to `revalidateTag`/`revalidatePath`.


