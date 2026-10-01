import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { SubmissionInbox, type FormSubmissionItem } from "@/components/forms/submission-inbox";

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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Submissions</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Review and respond to messages submitted through your public contact forms.
        </p>
      </div>

      <SubmissionInbox initialSubmissions={submissions} />
    </div>
  );
}
