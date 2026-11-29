-- Migration: 1_parity_upgrades
-- Covers Phases 1–5 additions for bio separation, multi-page, branding,
-- widget scheduling, newsletter capture, commerce/orders, custom domains,
-- subscriptions, and analytics attribution.

ALTER TABLE "pages"
  ADD COLUMN IF NOT EXISTS "bio" TEXT,
  ADD COLUMN IF NOT EXISTS "is_primary" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "hide_branding" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "custom_domain" VARCHAR(255),
  ADD COLUMN IF NOT EXISTS "custom_domain_verified" BOOLEAN NOT NULL DEFAULT false;

CREATE UNIQUE INDEX IF NOT EXISTS "pages_custom_domain_key" ON "pages"("custom_domain");

ALTER TABLE "widgets"
  ADD COLUMN IF NOT EXISTS "scheduled_start" TIMESTAMPTZ(6),
  ADD COLUMN IF NOT EXISTS "scheduled_end" TIMESTAMPTZ(6);

ALTER TABLE "analytics_events"
  ADD COLUMN IF NOT EXISTS "target_url" TEXT,
  ADD COLUMN IF NOT EXISTS "item_label" VARCHAR(120),
  ADD COLUMN IF NOT EXISTS "referrer_domain" VARCHAR(128),
  ADD COLUMN IF NOT EXISTS "utm_source" VARCHAR(64),
  ADD COLUMN IF NOT EXISTS "utm_medium" VARCHAR(64),
  ADD COLUMN IF NOT EXISTS "utm_campaign" VARCHAR(128),
  ADD COLUMN IF NOT EXISTS "country" VARCHAR(8),
  ADD COLUMN IF NOT EXISTS "device_type" VARCHAR(16);

CREATE TABLE IF NOT EXISTS "subscriptions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL,
  "plan" VARCHAR(32) NOT NULL DEFAULT 'free',
  "status" VARCHAR(32) NOT NULL DEFAULT 'active',
  "provider_sub_id" VARCHAR(128),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "subscriptions_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "subscriptions_user_id_key" ON "subscriptions"("user_id");
CREATE UNIQUE INDEX IF NOT EXISTS "subscriptions_provider_sub_id_key" ON "subscriptions"("provider_sub_id");
ALTER TABLE "subscriptions" ADD CONSTRAINT "subscriptions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE IF NOT EXISTS "newsletter_subscriptions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "page_id" UUID NOT NULL,
  "widget_id" UUID,
  "email" VARCHAR(255) NOT NULL,
  "name" VARCHAR(120),
  "status" VARCHAR(32) NOT NULL DEFAULT 'subscribed',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "newsletter_subscriptions_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "newsletter_subscriptions_page_id_email_key" ON "newsletter_subscriptions"("page_id", "email");
CREATE INDEX IF NOT EXISTS "newsletter_subscriptions_page_id_created_at_idx" ON "newsletter_subscriptions"("page_id", "created_at");
ALTER TABLE "newsletter_subscriptions" ADD CONSTRAINT "newsletter_subscriptions_page_id_fkey" FOREIGN KEY ("page_id") REFERENCES "pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE IF NOT EXISTS "products" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "page_id" UUID NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "description" TEXT,
  "price_cents" INTEGER NOT NULL,
  "currency" VARCHAR(8) NOT NULL DEFAULT 'USD',
  "product_type" VARCHAR(32) NOT NULL DEFAULT 'digital',
  "file_path" TEXT,
  "external_url" TEXT,
  "dodo_product_id" VARCHAR(128),
  "active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "products_page_id_active_idx" ON "products"("page_id", "active");
ALTER TABLE "products" ADD CONSTRAINT "products_page_id_fkey" FOREIGN KEY ("page_id") REFERENCES "pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE IF NOT EXISTS "orders" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "page_id" UUID NOT NULL,
  "product_id" UUID,
  "buyer_email" VARCHAR(255) NOT NULL,
  "buyer_name" VARCHAR(120),
  "note" TEXT,
  "amount_cents" INTEGER NOT NULL,
  "currency" VARCHAR(8) NOT NULL DEFAULT 'USD',
  "provider_payment_id" VARCHAR(128),
  "status" VARCHAR(32) NOT NULL DEFAULT 'pending',
  "download_token" VARCHAR(128),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "orders_provider_payment_id_key" ON "orders"("provider_payment_id");
CREATE UNIQUE INDEX IF NOT EXISTS "orders_download_token_key" ON "orders"("download_token");
CREATE INDEX IF NOT EXISTS "orders_page_id_created_at_idx" ON "orders"("page_id", "created_at");
ALTER TABLE "orders" ADD CONSTRAINT "orders_page_id_fkey" FOREIGN KEY ("page_id") REFERENCES "pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "orders" ADD CONSTRAINT "orders_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE CASCADE;
