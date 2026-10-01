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
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-black pb-6">
        <div>
          <div className="inline-flex items-center gap-2 border-2 border-black bg-[#FFE600] px-3 py-0.5 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000] mb-2">
            <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Spam-Free Messages</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-black font-display uppercase">
            Client Inquiries &amp; Submissions
          </h1>
          <p className="text-sm font-medium text-neutral-700 mt-1">
            Review and respond to direct client inquiries received via your Linkdeck contact forms.
          </p>
        </div>

        <div className="flex items-center gap-2 border-2 border-black bg-[#A6FAE2] px-3.5 py-2 text-xs text-black font-mono font-black uppercase tracking-wider shadow-[2px_2px_0px_#000]">
          <ShieldCheck className="h-4 w-4 stroke-[2.5] text-black" />
          <span>Cloudflare Turnstile Protected</span>
        </div>
      </div>

      <SubmissionInbox initialSubmissions={submissions} />
    </div>
  );
}
