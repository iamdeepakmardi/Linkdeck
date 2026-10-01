"use client";

import { useActionState, useState, useTransition } from "react";
import { updateProfileSettingsAction, togglePublishAction } from "@/modules/profile/actions";
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Loader2,
  Lock,
  Save,
  Sparkles,
} from "lucide-react";
import { MediaPicker } from "@/components/media/media-picker";

interface ProfileEditorProps {
  initialData: {
    pageId: string;
    name: string;
    avatar: string;
    bio: string;
    username: string;
    title: string;
    seoDescription: string;
    theme: string;
    published: boolean;
  };
}

export function ProfileEditor({ initialData }: ProfileEditorProps) {
  const [state, formAction, isPending] = useActionState(
    updateProfileSettingsAction,
    null
  );

  const [published, setPublished] = useState(initialData.published);
  const [currentUsername, setCurrentUsername] = useState(initialData.username);
  const [avatarPreview, setAvatarPreview] = useState(initialData.avatar);
  const [isPublishPending, startPublishTransition] = useTransition();

  const handleTogglePublish = () => {
    startPublishTransition(async () => {
      const res = await togglePublishAction(initialData.pageId);
      if (res.published !== undefined) {
        setPublished(res.published);
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Publish & Status Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-border bg-theme-bg-subtle p-5">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
              published
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
            }`}
          >
            {published ? <Globe className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-foreground">
                Page Status: {published ? "Published & Live" : "Private Draft"}
              </h2>
            </div>
            <p className="text-xs text-theme-text-muted mt-0.5">
              {published
                ? "Your Linkdeck is edge-cached and visible to the world."
                : "Only you can see this page. Visitors will see a draft notice."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {published && (
            <a
              href={`/${currentUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-theme-bg-subtle transition"
            >
              <span>View live page</span>
              <ExternalLink className="h-3.5 w-3.5 text-theme-text-muted" />
            </a>
          )}

          <button
            type="button"
            onClick={handleTogglePublish}
            disabled={isPublishPending}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
              published
                ? "border border-border bg-background text-foreground hover:bg-theme-bg-subtle"
                : "bg-foreground text-background hover:opacity-90"
            }`}
          >
            {isPublishPending ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Updating...</span>
              </>
            ) : published ? (
              "Unpublish to Draft"
            ) : (
              "Publish to Edge"
            )}
          </button>
        </div>
      </div>

      {/* Main Settings Form */}
      <form action={formAction} className="space-y-6">
        {state?.error && (
          <div
            role="alert"
            className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
          >
            {state.error}
          </div>
        )}

        {state?.success && (
          <div
            role="status"
            className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{state.message}</span>
          </div>
        )}

        {/* Section 1: Public Identity */}
        <div className="rounded-xl border border-border bg-background p-6 space-y-5">
          <div className="border-b border-border pb-3">
            <h3 className="font-semibold text-foreground text-sm">Identity & Bio</h3>
            <p className="text-xs text-theme-text-muted mt-0.5">
              Your name, photo, and short bio shown at the top of your page.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex flex-col items-center gap-2">
              <div className="h-20 w-20 rounded-full border border-border bg-theme-bg-subtle overflow-hidden flex items-center justify-center text-lg font-bold text-foreground">
                {avatarPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="h-full w-full object-cover"
                    onError={() => setAvatarPreview("")}
                  />
                ) : (
                  (initialData.name || "U").charAt(0).toUpperCase()
                )}
              </div>
              <span className="text-[11px] text-theme-text-muted">Preview</span>
            </div>

            <div className="flex-1 w-full space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1.5"
                >
                  Display Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  defaultValue={initialData.name}
                  placeholder="Alex Rivera"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition"
                />
              </div>

              <div>
                <MediaPicker
                  label="Avatar Image"
                  value={avatarPreview}
                  onChange={(url) => setAvatarPreview(url)}
                />
                <input type="hidden" name="avatar" value={avatarPreview} />
                <p className="text-[11px] text-theme-text-muted mt-1">
                  Upload directly or provide an external image URL.
                </p>
              </div>

              <div>
                <label
                  htmlFor="bio"
                  className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1.5"
                >
                  Short Bio
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  rows={3}
                  maxLength={300}
                  defaultValue={initialData.bio}
                  placeholder="Designer & software engineer crafting thoughtful digital products."
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: URL & SEO */}
        <div className="rounded-xl border border-border bg-background p-6 space-y-5">
          <div className="border-b border-border pb-3">
            <h3 className="font-semibold text-foreground text-sm">URL Slug & SEO</h3>
            <p className="text-xs text-theme-text-muted mt-0.5">
              Choose your personal URL and customize how your site appears in Google searches and social media.
            </p>
          </div>

          <div>
            <label
              htmlFor="username"
              className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1.5"
            >
              Username (URL slug)
            </label>
            <div className="flex items-center rounded-lg border border-border bg-background px-3 focus-within:border-foreground focus-within:ring-1 focus-within:ring-foreground transition">
              <span className="text-xs text-theme-text-muted font-mono select-none">
                linkdeck.dev/
              </span>
              <input
                id="username"
                name="username"
                type="text"
                required
                defaultValue={initialData.username}
                onChange={(e) => setCurrentUsername(e.target.value.toLowerCase())}
                placeholder="username"
                className="w-full bg-transparent py-2 pl-1 pr-2 text-sm font-mono text-foreground focus:outline-none"
              />
            </div>
            <p className="text-[11px] text-theme-text-muted mt-1">
              3–30 lowercase letters, numbers, hyphens, and underscores. Cannot be a reserved name.
            </p>
          </div>

          <div>
            <label
              htmlFor="title"
              className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1.5"
            >
              Browser Page Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              defaultValue={initialData.title}
              placeholder="Alex Rivera — Designer & Developer"
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition"
            />
          </div>

          <div>
            <label
              htmlFor="seoDescription"
              className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1.5"
            >
              Meta Description (for search engines and social cards)
            </label>
            <textarea
              id="seoDescription"
              name="seoDescription"
              rows={2}
              maxLength={200}
              defaultValue={initialData.seoDescription}
              placeholder="Explore projects, articles, and links by Alex Rivera."
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition resize-none"
            />
          </div>
        </div>

        {/* Hidden Theme Field (handled in themes editor) */}
        <input type="hidden" name="theme" value={initialData.theme} />

        {/* Submit Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-xs font-semibold text-background hover:opacity-90 disabled:opacity-50 transition"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving settings...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Profile Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
