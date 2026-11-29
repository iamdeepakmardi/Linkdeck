import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import PublicPage from "@/app/[username]/page";

export const dynamic = "force-dynamic";

export default async function CustomDomainPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  const normalized = domain.toLowerCase().replace(/^www\./, "");

  const page = await db.page.findFirst({
    where: {
      custom_domain: normalized,
      custom_domain_verified: true,
    },
    select: { username: true },
  });

  if (!page) {
    notFound();
  }

  return <PublicPage params={Promise.resolve({ username: page.username })} />;
}
