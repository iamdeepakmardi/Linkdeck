import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { normalizeCustomDomain } from "@/modules/domains/utils";

export const dynamic = "force-dynamic";

const domainSchema = z.object({
  pageId: z.string().uuid(),
  domain: z.string().trim().min(3).max(255),
});

export async function POST(request: Request) {
  const { dbUser } = await requireUser();
  const json = await request.json().catch(() => null);
  const parsed = domainSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid domain payload." }, { status: 400 });
  }

  const normalized = normalizeCustomDomain(parsed.data.domain);
  if (!normalized) {
    return NextResponse.json({ error: "Enter a valid domain like links.example.com" }, { status: 400 });
  }

  const page = await db.page.findFirst({
    where: { id: parsed.data.pageId, user_id: dbUser.id },
  });
  if (!page) {
    return NextResponse.json({ error: "Page not found or unauthorized." }, { status: 404 });
  }

  const conflict = await db.page.findFirst({
    where: { custom_domain: normalized, id: { not: page.id } },
    select: { id: true },
  });
  if (conflict) {
    return NextResponse.json(
      { error: "This domain is already connected to another Linkdeck page." },
      { status: 409 }
    );
  }

  // Verify DNS CNAME or A/TXT record via Cloudflare DNS-over-HTTPS
  let verified = false;
  try {
    const dohRes = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(normalized)}&type=CNAME`,
      { headers: { Accept: "application/dns-json" } }
    );
    if (dohRes.ok) {
      const dns = (await dohRes.json()) as {
        Answer?: Array<{ data?: string }>;
      };
      verified = Boolean(
        dns.Answer?.some((a) =>
          (a.data || "").toLowerCase().includes("linkdeck") ||
          (a.data || "").toLowerCase().includes("workers.dev")
        )
      );
    }
  } catch {
    verified = false;
  }

  await db.page.update({
    where: { id: page.id },
    data: {
      custom_domain: normalized,
      custom_domain_verified: verified,
    },
  });

  return NextResponse.json({
    ok: true,
    domain: normalized,
    verified,
    cnameTarget: "cname.linkdeck.dev",
  });
}
