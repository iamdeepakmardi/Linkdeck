import type { Metadata } from "next";
import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { ProfileEditor } from "@/components/profile/profile-editor";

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
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <div className="mb-8 border-b border-border pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Profile & Page Settings
        </h1>
        <p className="text-sm text-theme-text-muted mt-1">
          Manage your personal brand, custom Linkdeck handle, search optimization, and edge publish status.
        </p>
      </div>

      <ProfileEditor initialData={initialData} />
    </div>
  );
}
