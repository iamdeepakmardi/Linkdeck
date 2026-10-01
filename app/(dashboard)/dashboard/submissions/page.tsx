import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { SubmissionInbox, type FormSubmissionItem } from "@/components/forms/submission-inbox";
import { Inbox, ShieldCheck, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SubmissionsPage() {
  const auth = await requireUser();

  const userPages = await db.page.findMany({
    where: { user_id: auth.dbUser.id },
    select: { id: true },
  });

  const pageIds = userPages.map((p) => p.id);

  const rawSubmissions = await db.formSubmission.findMany({
    where: {
      page_id: { in: pageIds },
    },
    orderBy: { created_at: "desc" },
  });

  const submissions: FormSubmissionItem[] = rawSubmissions.map((s) => ({
    id: s.id,
    page_id: s.page_id,
    widget_id: s.widget_id,
    form_data: (s.form_data as { name?: string; email?: string; message?: string }) || {},
    status: s.status as "new" | "read" | "archived",
    created_at: s.created_at.toISOString(),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-0.5 text-xs font-mono text-purple-300 mb-2">
            <Sparkles className="h-3 w-3 text-purple-400" />
            <span>Spam-Free Messages</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Client Inquiries &amp; Form Submissions
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Review and respond to direct client inquiries received via your Linkdeck contact forms.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-950/20 px-3.5 py-2 text-xs text-emerald-300 font-mono">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>Cloudflare Turnstile Protected</span>
        </div>
      </div>

      <SubmissionInbox initialSubmissions={submissions} />
    </div>
  );
}
