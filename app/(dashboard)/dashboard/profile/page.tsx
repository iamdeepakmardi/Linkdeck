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

export default async function ProfileSettingsPage() {
  const { dbUser } = await requireUser();

  const page = await db.page.findFirst({
    where: { user_id: dbUser.id },
  });

  const initialData = {
    pageId: page?.id || "",
    name: dbUser.name || "",
    avatar: dbUser.avatar || "",
    bio: page?.description || "",
    username: page?.username || dbUser.email.split("@")[0],
    title: page?.title || "",
    seoDescription: page?.description || "",
    theme: page?.theme || "clean",
    published: page?.published || false,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 space-y-8">
      <div className="border-b border-white/10 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-0.5 text-xs font-mono text-purple-300 mb-2">
          <Sparkles className="h-3 w-3 text-purple-400" />
          <span>Brand &amp; Domain Configuration</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Profile &amp; Page Settings
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Manage your personal branding, custom Linkdeck handle, search optimization, and edge publish status.
        </p>
      </div>

      <ProfileEditor initialData={initialData} />
    </div>
  );
}
