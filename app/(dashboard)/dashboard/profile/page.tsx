import type { Metadata } from "next";
import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { ProfileEditor } from "@/components/profile/profile-editor";
import { Sparkles, UserCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Profile & Page Settings — Linkdeck",
  description: "Update your profile details, custom URL, SEO tags, and publish settings.",
};

export const dynamic = "force-dynamic";

export default async function ProfileSettingsPage({
  searchParams,
}: {
  searchParams?: Promise<{ pageId?: string }>;
}) {
  const { dbUser } = await requireUser();
  const resolvedParams = searchParams ? await searchParams : {};

  const pages = await db.page.findMany({
    where: { user_id: dbUser.id },
    orderBy: [{ is_primary: "desc" }, { created_at: "asc" }],
  });
  const page =
    (resolvedParams?.pageId && pages.find((p) => p.id === resolvedParams.pageId)) ||
    pages[0];

  const initialData = {
    pageId: page?.id || "",
    name: dbUser.name || "",
    avatar: dbUser.avatar || "",
    bio: page?.bio || "",
    username: page?.username || dbUser.email.split("@")[0],
    title: page?.title || "",
    seoDescription: page?.description || "",
    theme: page?.theme || "clean",
    published: page?.published || false,
    hideBranding: page?.hide_branding || false,
    customDomain: page?.custom_domain || "",
    customDomainVerified: page?.custom_domain_verified || false,
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="border-b-2 border-black pb-6">
        <div className="inline-flex items-center gap-2 border-2 border-black bg-[#FFE600] px-3 py-0.5 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000] mb-2">
          <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>Brand &amp; Domain Configuration</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-black font-display uppercase">
          Profile &amp; Page Settings
        </h1>
        <p className="text-sm font-medium text-neutral-700 mt-1">
          Manage your personal branding, custom Linkdeck handle, search optimization, and edge publish status.
        </p>
      </div>

      <ProfileEditor initialData={initialData} />
    </div>
  );
}
