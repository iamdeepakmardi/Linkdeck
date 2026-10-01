import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

declare global {
  var __prismaClient: PrismaClient | undefined;
}

/**
 * Resolve the database connection string.
 *
 * Priority:
 *  1. Caller-supplied string (tests / seed scripts)
 *  2. Cloudflare Hyperdrive binding — used in production Workers.
 *     Hyperdrive handles global connection pooling at the CF network layer,
 *     so `pg` connects to a local loopback socket instead of making a raw
 *     TCP+TLS handshake to Supabase on every request.
 *  3. process.env.DATABASE_URL — local Next.js dev server
 */
function resolveConnectionString(explicit?: string): {
  connectionString: string;
  isHyperdrive: boolean;
} {
  if (explicit) return { connectionString: explicit, isHyperdrive: false };

  // Attempt to read the Hyperdrive binding from the CF Worker context.
  // This import is tree-shaken / no-op outside of the CF runtime.
  try {
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext({ async: false });
    const hyperdrive = ctx?.env?.HYPERDRIVE as { connectionString: string } | undefined;
    if (hyperdrive?.connectionString) {
      return { connectionString: hyperdrive.connectionString, isHyperdrive: true };
    }
  } catch {
    // Not in a CF Worker context (local dev) — fall through
  }

  return {
    connectionString:
      process.env.DATABASE_URL ||
      "postgresql://postgres:postgres@127.0.0.1:5432/postgres",
    isHyperdrive: false,
  };
}

export function createPrismaClient(connectionString?: string): PrismaClient {
  const { connectionString: connStr, isHyperdrive } = resolveConnectionString(connectionString);

  const isLocal =
    connStr.includes("localhost") ||
    connStr.includes("127.0.0.1") ||
    isHyperdrive; // Hyperdrive provides a plaintext loopback — no external SSL needed

  let host = "";
  if (!isLocal) {
    try {
      const parsed = new URL(connStr.replace(/^postgres(ql)?:\/\//, "http://"));
      host = parsed.hostname;
    } catch {}
  }

  const pool = new Pool({
    connectionString: connStr,
    // Hyperdrive: no SSL (loopback). Remote Supabase: require SSL.
    ssl: isLocal ? undefined : { rejectUnauthorized: false, servername: host || undefined },
    // Keep pool minimal — Hyperdrive manages the real pool externally.
    // For direct connections we still limit to avoid connection exhaustion on cold starts.
    max: isHyperdrive ? 1 : 5,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 5000,
  });

  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
}

export function getDb(): PrismaClient {
  if (process.env.NODE_ENV === "production") {
    // In Workers, each isolate is ephemeral — always create a fresh client.
    // Hyperdrive makes this cheap (no TCP handshake to origin on every call).
    return createPrismaClient();
  }

  // Dev: reuse a singleton to avoid exhausting local Postgres connections.
  if (!global.__prismaClient) {
    global.__prismaClient = createPrismaClient();
  }
  return global.__prismaClient;
}

export const db = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getDb();
    const value = (client as unknown as Record<string | symbol, unknown>)[prop];
    if (typeof value === "function") {
      return value.bind(client);
    }
    return value;
  },
});

export default db;
