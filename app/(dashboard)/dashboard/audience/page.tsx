import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { AudienceTable } from "@/components/forms/audience-table";
import { Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AudiencePage({
  searchParams,
}: {
  searchParams?: Promise<{ pageId?: string }>;
}) {
  const { dbUser } = await requireUser();
  const resolved = searchParams ? await searchParams : {};

  const pages = await db.page.findMany({
    where: { user_id: dbUser.id },
    orderBy: [{ is_primary: "desc" }, { created_at: "asc" }],
  });
  const page =
    (resolved?.pageId && pages.find((p) => p.id === resolved.pageId)) || pages[0];

  if (!page) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm font-mono">
        Create a page first to view audience subscribers and orders.
      </div>
    );
  }

  const [subscribers, orders] = await Promise.all([
    db.newsletterSubscription.findMany({
      where: { page_id: page.id },
      orderBy: { created_at: "desc" },
    }),
    db.order.findMany({
      where: { page_id: page.id },
      orderBy: { created_at: "desc" },
    }),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8 text-black">
      <div className="border-b-2 border-black pb-6">
        <div className="inline-flex items-center gap-2 border-2 border-black bg-[#A6FAE2] px-3 py-0.5 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000] mb-2">
          <Users className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>Audience &amp; Monetization</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-black font-display uppercase">
          Subscribers &amp; Orders
        </h1>
        <p className="text-sm font-medium text-neutral-700 mt-1">
          Newsletter signups, fan tips, and digital product orders for{" "}
          <span className="font-mono font-bold bg-[#FFE600] px-1.5 py-0.5 border border-black">
            @{page.username}
          </span>
          .
        </p>
      </div>

      <AudienceTable
        username={page.username}
        subscribers={subscribers.map((s) => ({
          id: s.id,
          email: s.email,
          name: s.name,
          status: s.status,
          created_at: s.created_at.toISOString(),
        }))}
        orders={orders.map((o) => ({
          id: o.id,
          buyer_email: o.buyer_email,
          buyer_name: o.buyer_name,
          amount_cents: o.amount_cents,
          currency: o.currency,
          status: o.status,
          note: o.note,
          created_at: o.created_at.toISOString(),
        }))}
      />
    </div>
  );
}
