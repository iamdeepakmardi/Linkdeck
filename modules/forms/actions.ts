"use server";

import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { z } from "zod";

const updateStatusSchema = z.object({
  submissionId: z.string().uuid(),
  status: z.enum(["new", "read", "archived"]),
});

export async function updateSubmissionStatusAction(input: z.infer<typeof updateStatusSchema>) {
  const auth = await requireUser();
  const parsed = updateStatusSchema.safeParse(input);

  if (!parsed.success) {
    return { error: "Invalid status update payload." };
  }

  const { submissionId, status } = parsed.data;

  // Authorization check: Verify user owns the page this submission belongs to
  const submission = await db.formSubmission.findUnique({
    where: { id: submissionId },
    include: { page: true },
  });

  if (!submission || submission.page.user_id !== auth.dbUser.id) {
    return { error: "Unauthorized or submission not found." };
  }

  await db.formSubmission.update({
    where: { id: submissionId },
    data: { status },
  });

  return { success: true };
}

export async function deleteSubmissionAction(submissionId: string) {
  const auth = await requireUser();

  const submission = await db.formSubmission.findUnique({
    where: { id: submissionId },
    include: { page: true },
  });

  if (!submission || submission.page.user_id !== auth.dbUser.id) {
    return { error: "Unauthorized or submission not found." };
  }

  await db.formSubmission.delete({
    where: { id: submissionId },
  });

  return { success: true };
}
