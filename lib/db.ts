import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var __prismaClient: PrismaClient | undefined;
}

export function createPrismaClient(connectionString?: string): PrismaClient {
  const connStr =
    connectionString ||
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@127.0.0.1:5432/postgres";

  // Configure pg Pool for Supavisor transaction pooler compatibility
  const isLocal = connStr.includes("localhost") || connStr.includes("127.0.0.1");
  let host = "";
  try {
    const parsed = new URL(connStr.replace(/^postgres(ql)?:\/\//, "http://"));
    host = parsed.hostname;
  } catch {}

  const pool = new Pool({
    connectionString: connStr,
    ssl: isLocal ? undefined : { rejectUnauthorized: false, servername: host || undefined },
    max: 10,
    idleTimeoutMillis: 20000,
    connectionTimeoutMillis: 5000,
  });

  // Always supply driver adapter to ensure Prisma uses JS driver, not Rust binary
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
}

export function getDb(): PrismaClient {
  if (process.env.NODE_ENV === "production") {
    return createPrismaClient();
  }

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
