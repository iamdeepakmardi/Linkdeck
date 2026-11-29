# Linkdeck

> **Widget-Based Link-in-Bio Platform — Built for Cloudflare Workers.**  
> *"Start with links. Grow into a website."*

Linkdeck is a fast, developer-friendly, and extensible link-in-bio platform that starts as a clean link list and seamlessly expands into a complete personal website — with zero migration, no rebuilds, and no URL changes.

---

## 🚀 Key Highlights & Philosophy

- **Edge Native:** Built specifically for **Cloudflare Workers** using `@opennextjs/cloudflare`. Zero long-lived Node.js servers, zero cold starts, minimal edge CPU usage (<10ms).
- **First-Class "Clean" Theme:** Designed from the ground up for personal domains. Quiet, high-contrast, editorial typography, zero drop shadows, zero tacky gradients. Looks like a deliberate personal site, not an ad-filled link tree.
- **Dynamic RSC with Edge Caching (No ISR / No KV / No R2):** Public profile pages are rendered via React Server Components, cached directly at Cloudflare's global edge (`Cache-Control: public, s-maxage=300, stale-while-revalidate=3600`). Publishing triggers an instant, URL-scoped cache purge (`caches.default.delete(new Request(url))`).
- **Prisma via Driver Adapter:** Connects to **Supabase PostgreSQL** via `@prisma/adapter-pg` and transaction pooling. No native binary engines; 100% JavaScript edge driver execution.
- **Extensible 15-Widget Architecture:** Fully modular widget registry (`modules/widgets/registry.ts`). Adding a widget requires only one typed definition without modifying editor internals or page rendering.
- **Privacy-Preserving Analytics:** Built-in visitor and click tracking without invasive cookies, honoring Do-Not-Track (DNT) and Sec-GPC headers with rotating daily visitor hashes.
- **Spam-Protected Contact Forms:** Server-side Zod validation, honeypot inputs, Cloudflare Turnstile bot protection, and an inbox dashboard for managing incoming messages.
- **Package Manager:** Strictly powered by **Bun** (`bun@1.4.0` with `bun.lock`).

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Runtime** | Cloudflare Workers via `@opennextjs/cloudflare` |
| **Framework** | Next.js 15 (App Router, RSC, Server Actions) |
| **Language** | Strict TypeScript 5.8 |
| **Package Manager** | **Bun** (`bun install`, `bun run`, `bun test`) |
| **Database** | Supabase PostgreSQL + Prisma (`@prisma/adapter-pg`) |
| **Auth** | Supabase Auth (`@supabase/ssr`) with HTTP-only cookies |
| **Storage** | Supabase Storage (`page-media`) with 5MB validation |
| **Styling** | Tailwind CSS + CSS Variables / Design Tokens |
| **Components** | Radix UI + shadcn/ui + Lucide Icons |
| **Drag & Drop** | `@dnd-kit/core` & `@dnd-kit/sortable` |
| **Charts** | Recharts (area time-series) |
| **Testing** | Vitest (Unit/Integration) + Playwright (E2E) |

---

## 📂 Repository Structure

```
├── app/
│   ├── (auth)/               # Login, Register, Password Reset
│   ├── (dashboard)/          # Dashboard shell, Profile, Editor, Analytics, Submissions
│   ├── [username]/           # Ultra-lightweight edge-cached public page
│   ├── api/
│   │   ├── analytics/        # Privacy-conscious beacon ingest
│   │   ├── forms/submit/     # Contact form submission endpoint
│   │   ├── upload/           # Tenant-scoped media upload endpoint
│   │   └── health/           # Diagnostic route
│   ├── sitemap.ts            # Dynamic XML sitemap
│   └── robots.ts             # Robots.txt handler
├── components/
│   ├── analytics/            # Analytics chart & client beacon
│   ├── editor/               # Widget library, sortable canvas, settings panel
│   ├── forms/                # Submission inbox
│   ├── media/                # Media asset picker modal
│   ├── profile/              # Profile settings & publish bar
│   ├── themes/               # Theme selection drawer
│   └── ui/                   # Modular UI primitives
├── docs/
│   └── DECISIONS.md          # Architecture Decision Records (ADRs)
├── modules/
│   ├── auth/                 # Auth actions, user provisioning & session verification
│   ├── expansion/            # Bio -> Open Page expansion objectives
│   ├── forms/                # Form submission actions
│   ├── profile/              # Profile schemas & publish actions
│   ├── themes/               # Shipped themes (Clean default) & token definitions
│   └── widgets/              # Central registry & 15 widget definitions
├── prisma/
│   ├── schema.prisma         # Postgres schema (User, Page, Widget, AnalyticsEvent, FormSubmission)
│   └── migrations/           # Versioned SQL migrations
├── tests/
│   ├── unit/                 # Vitest test suites (schemas, security, tokens, auth)
│   └── e2e/                  # Playwright user journey tests
├── FEATURES.md               # Single source of truth progress checklist
├── open-next.config.ts       # OpenNext Cloudflare worker config (dummy incremental cache)
├── wrangler.jsonc            # Cloudflare Workers configuration
└── package.json              # Bun scripts & pinned dependencies
```

---

## ⚡ Getting Started (Local Development)

### 1. Prerequisites
- **Bun** >= 1.2 (`curl -fsSL https://bun.sh/install | bash`)
- A **Supabase project** (Free or Pro tier) with PostgreSQL, Auth, and Storage enabled.
- Node.js >= 20.x (for Wrangler CLI tooling).

### 2. Clone and Install
```bash
git clone https://github.com/iamdeepakmardi/Linkdeck.git
cd Linkdeck

# Install strictly with Bun
bun install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in your Supabase project credentials:
```env
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"

# Optional Cloudflare Turnstile bot verification
CLOUDFLARE_TURNSTILE_SECRET_KEY=""
```

### 4. Run Database Migrations
Apply the initial Prisma migration against your Supabase database:
```bash
bun run prisma:deploy
# or to generate Prisma client:
bun run prisma:generate
```

### 5. Start the Development Server
```bash
# Standard Next.js dev server
bun run dev

# Open http://localhost:3000 in your browser
```

---

## 🧪 Testing & Quality Assurance

Run the automated test suites:

```bash
# 1. Typecheck strict TypeScript
bun run typecheck

# 2. Run Vitest Unit & Integration test suites
bun run test

# 3. Run Playwright End-to-End tests
bun run test:e2e
```

---

## ☁️ Cloudflare Workers Deployment

Linkdeck compiles directly into `.open-next/worker.js` and deploys to Cloudflare Workers with zero R2 or KV dependencies.

### Step 1: Login to Cloudflare Wrangler
```bash
bunx wrangler login
```

### Step 2: Build the Worker
```bash
bun run build:worker
```

### Step 3: Preview Locally in `workerd`
Simulate the exact Cloudflare Workers edge environment locally:
```bash
bun run preview
```

### Step 4: Deploy to Production
```bash
bun run deploy
```

Configure your secrets in Cloudflare Workers via Wrangler:
```bash
bunx wrangler secret put NEXT_PUBLIC_SUPABASE_URL
bunx wrangler secret put NEXT_PUBLIC_SUPABASE_ANON_KEY
bunx wrangler secret put DATABASE_URL
```

---

## 📋 Feature Tracking

All features and completion milestones are maintained in **exactly one file**: [`FEATURES.md`](file:///Users/deepakmardi/dev/Linkdeck/FEATURES.md).

For architectural context and rationale behind choices, refer to [`docs/DECISIONS.md`](file:///Users/deepakmardi/dev/Linkdeck/docs/DECISIONS.md).

---

## 📄 License
MIT © Linkdeck Contributors
