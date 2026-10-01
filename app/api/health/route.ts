import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const results: {
    status: "ok" | "degraded" | "error";
    timestamp: string;
    runtime: string;
    checks: {
      prisma: { status: "ok" | "error" | "mocked"; details?: string };
      supabaseAuth: { status: "ok" | "error" | "unconfigured"; details?: string };
      storage: { status: "ok" | "error" | "unconfigured"; details?: string };
      cache: { status: "ok"; mechanism: string };
    };
  } = {
    status: "ok",
    timestamp: new Date().toISOString(),
    runtime: typeof caches !== "undefined" ? "cloudflare-workers" : "node",
    checks: {
      prisma: { status: "ok" },
      supabaseAuth: { status: "ok" },
      storage: { status: "ok" },
      cache: { status: "ok", mechanism: "Cache-Control: public, s-maxage=300, stale-while-revalidate=3600" },
    },
  };

  // 1. Prisma Query Test
  try {
    if (!process.env.DATABASE_URL) {
      results.checks.prisma = {
        status: "mocked",
        details: "DATABASE_URL not set in current environment; client fallback ready.",
      };
    } else {
      // Execute a test query
      const res = await db.$queryRaw<Array<{ connected: number }>>`SELECT 1 as connected`;
      results.checks.prisma = {
        status: "ok",
        details: `Connected to PostgreSQL via @prisma/adapter-pg: ${JSON.stringify(res)}`,
      };
    }
  } catch (error) {
    results.checks.prisma = {
      status: "error",
      details: error instanceof Error ? `${error.name}: ${error.message}` : String(error),
    };
    results.status = "degraded";
  }

  // 2. Supabase Auth Check
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error && error.message.includes("Invalid API key")) {
      results.checks.supabaseAuth = {
        status: "unconfigured",
        details: "Supabase anon key is default/placeholder.",
      };
    } else {
      results.checks.supabaseAuth = {
        status: "ok",
        details: data.user ? `Authenticated as ${data.user.id}` : "Anonymous user check succeeded",
      };
    }
  } catch (error) {
    results.checks.supabaseAuth = {
      status: "error",
      details: error instanceof Error ? error.message : String(error),
    };
  }

  // 3. Supabase Storage Check
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.storage.listBuckets();
    if (error) {
      results.checks.storage = {
        status: "unconfigured",
        details: error.message,
      };
    } else {
      results.checks.storage = {
        status: "ok",
        details: `Available buckets: ${data.map((b) => b.name).join(", ") || "none"}`,
      };
    }
  } catch (error) {
    results.checks.storage = {
      status: "error",
      details: error instanceof Error ? error.message : String(error),
    };
  }

  return NextResponse.json(results);
}
