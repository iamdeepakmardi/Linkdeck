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
    hideBranding?: boolean;
    customDomain?: string;
    customDomainVerified?: boolean;
  };
}

export function ProfileEditor({ initialData }: ProfileEditorProps) {
  const [state, formAction, isPending] = useActionState(
    updateProfileSettingsAction,
    null
  );

  const [published, setPublished] = useState(initialData.published);
  const [hideBranding, setHideBranding] = useState(Boolean(initialData.hideBranding));
  const [customDomain, setCustomDomain] = useState(initialData.customDomain || "");
  const [domainVerified, setDomainVerified] = useState(Boolean(initialData.customDomainVerified));
  const [domainStatus, setDomainStatus] = useState<string | null>(null);
  const [verifyingDomain, setVerifyingDomain] = useState(false);

  const handleVerifyDomain = async () => {
    if (!customDomain.trim()) return;
    setVerifyingDomain(true);
    setDomainStatus(null);
    try {
      const res = await fetch("/api/domains/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageId: initialData.pageId, domain: customDomain }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        verified?: boolean;
        domain?: string;
        cnameTarget?: string;
        error?: string;
      };
      if (!res.ok) {
        setDomainStatus(data.error || "Verification failed.");
      } else {
        setCustomDomain(data.domain || customDomain);
        setDomainVerified(Boolean(data.verified));
        setDomainStatus(
          data.verified
            ? `Verified! ${data.domain} is live.`
            : `Saved ${data.domain}. Point CNAME to ${data.cnameTarget} and re-verify.`
        );
      }
    } catch {
      setDomainStatus("Network error verifying domain.");
    } finally {
      setVerifyingDomain(false);
    }
  };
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000]">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center border-2 border-black shadow-[2px_2px_0px_#000] ${
              published
                ? "bg-[#A6FAE2] text-black"
                : "bg-[#FFE600] text-black"
            }`}
          >
            {published ? <Globe className="h-5 w-5 stroke-[2.5]" /> : <Lock className="h-5 w-5 stroke-[2.5]" />}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-black uppercase tracking-wide text-black">
                Status: {published ? "Published & Live on Edge" : "Private Draft Mode"}
              </h2>
            </div>
            <p className="text-xs font-medium text-neutral-600 mt-0.5">
              {published
                ? "Your Linkdeck is edge-cached and visible to the public."
                : "Only you can see this page. Visitors will receive a draft notice."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {published && (
            <a
              href={`/${currentUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-3.5 py-2 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
            >
              <span>View live page</span>
              <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" />
            </a>
          )}

          <button
            type="button"
            onClick={handleTogglePublish}
            disabled={isPublishPending}
            className={`inline-flex items-center gap-1.5 border-2 border-black px-4 py-2 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-140 disabled:opacity-50 ${
              published
                ? "bg-white hover:bg-neutral-100"
                : "bg-[#A6FAE2]"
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
            className="border-2 border-black bg-[#FF6B8B] p-4 text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0px_#000]"
          >
            {state.error}
          </div>
        )}

        {state?.success && (
          <div
            role="status"
            className="border-2 border-black bg-[#A6FAE2] p-4 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000] flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 stroke-[2.5]" />
            <span>{state.message}</span>
          </div>
        )}

        {/* Section 1: Public Identity */}
        <div className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_#000] space-y-5">
          <div className="border-b-2 border-black pb-3">
            <h3 className="font-black text-sm uppercase tracking-wide text-black">Identity &amp; Bio</h3>
            <p className="text-xs font-medium text-neutral-600 mt-0.5">
              Your name, photo, and short bio shown at the top of your page.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex flex-col items-center gap-2">
              <div className="h-20 w-20 border-3 border-black bg-[#FAF8F5] shadow-[3px_3px_0px_#000] overflow-hidden flex items-center justify-center text-xl font-black text-black">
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
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">Preview</span>
            </div>

            <div className="flex-1 w-full space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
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
                  className="w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm font-medium text-black placeholder:text-neutral-400 focus:outline-none focus:ring-0 shadow-[2px_2px_0px_#000] transition"
                />
              </div>

              <div>
                <MediaPicker
                  label="Avatar Image"
                  value={avatarPreview}
                  onChange={(url) => setAvatarPreview(url)}
                />
                <input type="hidden" name="avatar" value={avatarPreview} />
                <p className="text-[11px] font-medium text-neutral-600 mt-1">
                  Upload directly or provide an external image URL.
                </p>
              </div>

              <div>
                <label
                  htmlFor="bio"
                  className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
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
                  className="w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm font-medium text-black placeholder:text-neutral-400 focus:outline-none focus:ring-0 shadow-[2px_2px_0px_#000] transition resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: URL & SEO */}
        <div className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_#000] space-y-5">
          <div className="border-b-2 border-black pb-3">
            <h3 className="font-black text-sm uppercase tracking-wide text-black">URL Slug &amp; SEO</h3>
            <p className="text-xs font-medium text-neutral-600 mt-0.5">
              Choose your personal URL and customize how your site appears in Google searches and social media.
            </p>
          </div>

          <div>
            <label
              htmlFor="username"
              className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
            >
              Username (URL slug)
            </label>
            <div className="flex items-center border-2 border-black bg-white px-3 shadow-[2px_2px_0px_#000]">
              <span className="text-xs font-mono font-bold text-neutral-500 select-none">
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
                className="w-full bg-transparent py-2.5 pl-1 pr-2 text-sm font-mono font-bold text-black focus:outline-none"
              />
            </div>
            <p className="text-[11px] font-medium text-neutral-600 mt-1">
              3–30 lowercase letters, numbers, hyphens, and underscores. Cannot be a reserved name.
            </p>
          </div>

          <div>
            <label
              htmlFor="title"
              className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
            >
              Browser Page Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              defaultValue={initialData.title}
              placeholder="Alex Rivera — Designer & Developer"
              className="w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm font-medium text-black placeholder:text-neutral-400 focus:outline-none focus:ring-0 shadow-[2px_2px_0px_#000] transition"
            />
          </div>

          <div>
            <label
              htmlFor="seoDescription"
              className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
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
              className="w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm font-medium text-black placeholder:text-neutral-400 focus:outline-none focus:ring-0 shadow-[2px_2px_0px_#000] transition resize-none"
            />
          </div>
        </div>

        {/* Hidden Theme, Page ID & Branding Fields */}
        <input type="hidden" name="pageId" value={initialData.pageId} />
        <input type="hidden" name="theme" value={initialData.theme} />
        <input type="hidden" name="hideBranding" value={String(hideBranding)} />

        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000] flex items-center justify-between gap-4">
          <div>
            <h4 className="text-xs font-black uppercase tracking-wide text-black">
              Hide &ldquo;Built with Linkdeck&rdquo; Footer
            </h4>
            <p className="text-xs font-medium text-neutral-600 mt-0.5">
              Present a completely white-label personal site without platform branding.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setHideBranding(!hideBranding)}
            aria-label="Toggle hide branding"
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-black transition-colors ${
              hideBranding ? "bg-[#A6FAE2]" : "bg-neutral-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform mt-0.5 ${
                hideBranding ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        {/* Custom Domain Card */}
        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000] space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wide text-black">
                Custom Domain (CNAME)
              </h4>
              <p className="text-xs font-medium text-neutral-600 mt-0.5">
                Connect your own domain (e.g. links.yourdomain.com) via Cloudflare CNAME.
              </p>
            </div>
            {customDomain && (
              <span
                className={`border border-black px-2 py-0.5 text-[10px] font-mono font-black uppercase ${
                  domainVerified ? "bg-[#A6FAE2]" : "bg-[#FFE600]"
                }`}
              >
                {domainVerified ? "Verified" : "Pending DNS"}
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={customDomain}
              onChange={(e) => setCustomDomain(e.target.value)}
              placeholder="links.yourdomain.com"
              className="flex-1 border-2 border-black bg-[#FAF8F5] px-3 py-2 text-xs font-mono text-black focus:outline-none"
            />
            <button
              type="button"
              onClick={handleVerifyDomain}
              disabled={verifyingDomain || !customDomain.trim()}
              className="border-2 border-black bg-[#A6FAE2] px-4 py-2 text-xs font-black uppercase shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none disabled:opacity-50 cursor-pointer"
            >
              {verifyingDomain ? "Checking DNS..." : "Save & Verify DNS"}
            </button>
          </div>
          {domainStatus && (
            <p className="text-xs font-mono text-neutral-700">{domainStatus}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 border-2 border-black bg-[#FFE600] px-6 py-3 text-xs font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none disabled:opacity-50 transition-all duration-140 cursor-pointer"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving settings...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4 stroke-[2.5]" />
                <span>Save Profile Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
