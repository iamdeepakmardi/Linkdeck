"use client";

import { useState } from "react";
import { Mail, Check, Archive, Trash2, ExternalLink } from "lucide-react";
import { updateSubmissionStatusAction, deleteSubmissionAction } from "@/modules/forms/actions";

export interface FormSubmissionItem {
  id: string;
  page_id: string;
  widget_id: string;
  form_data: {
    name?: string;
    email?: string;
    message?: string;
  };
  status: "new" | "read" | "archived";
  created_at: string;
}

interface SubmissionInboxProps {
  initialSubmissions: FormSubmissionItem[];
}

export function SubmissionInbox({ initialSubmissions }: SubmissionInboxProps) {
  const [submissions, setSubmissions] = useState<FormSubmissionItem[]>(initialSubmissions);
  const [filter, setFilter] = useState<"all" | "new" | "read" | "archived">("all");
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmissionItem | null>(
    initialSubmissions[0] || null
  );

  const filtered = submissions.filter((s) => {
    if (filter === "all") return true;
    return s.status === filter;
  });

  const handleUpdateStatus = async (id: string, newStatus: "new" | "read" | "archived") => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
    if (selectedSubmission?.id === id) {
      setSelectedSubmission((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
    await updateSubmissionStatusAction({ submissionId: id, status: newStatus });
  };

  const handleDelete = async (id: string) => {
    setSubmissions((prev) => prev.filter((s) => s.id !== id));
    if (selectedSubmission?.id === id) {
      setSelectedSubmission(null);
    }
    await deleteSubmissionAction(id);
  };

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-3">
        {(["all", "new", "read", "archived"] as const).map((tab) => {
          const count =
            tab === "all" ? submissions.length : submissions.filter((s) => s.status === tab).length;
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition ${
                filter === tab
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {tab}
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  filter === tab
                    ? "bg-background/20 text-background"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {submissions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <Mail className="mx-auto h-8 w-8 text-muted-foreground/60 mb-2" />
          <h3 className="text-sm font-semibold text-foreground">Inbox is empty</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Messages sent via your page&apos;s Contact Form will appear here.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-8 text-center text-xs text-muted-foreground">
          No submissions matching the &quot;{filter}&quot; filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* List column */}
          <div className="md:col-span-5 rounded-xl border border-border bg-card divide-y divide-border overflow-hidden">
            {filtered.map((item) => {
              const isSelected = selectedSubmission?.id === item.id;
              const dateStr = new Date(item.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedSubmission(item);
                    if (item.status === "new") {
                      handleUpdateStatus(item.id, "read");
                    }
                  }}
                  className={`cursor-pointer p-4 text-left transition ${
                    isSelected ? "bg-muted" : "hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate text-xs font-semibold text-foreground">
                      {item.form_data.name || "Anonymous"}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{dateStr}</span>
                  </div>
                  <div className="truncate text-[11px] text-muted-foreground mt-0.5">
                    {item.form_data.email}
                  </div>
                  <p className="truncate text-xs text-foreground/80 mt-1">
                    {item.form_data.message}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    {item.status === "new" && (
                      <span className="inline-block rounded bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                        New
                      </span>
                    )}
                    {item.status === "archived" && (
                      <span className="inline-block rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        Archived
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Details column */}
          <div className="md:col-span-7 rounded-xl border border-border bg-card p-6">
            {selectedSubmission ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between border-b border-border pb-4">
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {selectedSubmission.form_data.name || "Anonymous"}
                    </h3>
                    <a
                      href={`mailto:${selectedSubmission.form_data.email}`}
                      className="mt-0.5 inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {selectedSubmission.form_data.email}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Received on{" "}
                      {new Date(selectedSubmission.created_at).toLocaleString("en-US", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {selectedSubmission.status !== "read" && (
                      <button
                        onClick={() => handleUpdateStatus(selectedSubmission.id, "read")}
                        title="Mark as Read"
                        className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {selectedSubmission.status !== "archived" ? (
                      <button
                        onClick={() => handleUpdateStatus(selectedSubmission.id, "archived")}
                        title="Archive"
                        className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <Archive className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleUpdateStatus(selectedSubmission.id, "read")}
                        title="Unarchive"
                        className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted hover:text-foreground text-xs"
                      >
                        Unarchive
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(selectedSubmission.id)}
                      title="Delete"
                      className="rounded-lg border border-border p-2 text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Message Body
                  </h4>
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-xs leading-relaxed text-foreground whitespace-pre-wrap">
                    {selectedSubmission.form_data.message}
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={`mailto:${selectedSubmission.form_data.email}?subject=${encodeURIComponent(
                      "Re: Your message via Linkdeck"
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90 transition"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Reply via Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-muted-foreground">
                Select a message on the left to read details.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
