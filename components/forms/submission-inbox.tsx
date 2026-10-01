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
      <div className="flex flex-wrap items-center gap-2 border-b-2 border-black pb-4">
        {(["all", "new", "read", "archived"] as const).map((tab) => {
          const count =
            tab === "all" ? submissions.length : submissions.filter((s) => s.status === tab).length;
          const isActive = filter === tab;
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`inline-flex items-center gap-2 border-2 border-black px-3.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-140 ${
                isActive
                  ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]"
                  : "bg-white text-black shadow-[2px_2px_0px_#000] hover:bg-[#FAF8F5] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
              }`}
            >
              <span>{tab}</span>
              <span
                className={`border border-black px-1.5 py-0.2 text-[10px] font-mono font-bold ${
                  isActive ? "bg-white text-black" : "bg-[#FAF8F5] text-black"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {submissions.length === 0 ? (
        <div className="border-3 border-dashed border-black bg-[#FAF8F5] p-12 text-center shadow-[4px_4px_0px_#000]">
          <Mail className="mx-auto h-10 w-10 text-black stroke-[2.5] mb-2" />
          <h3 className="text-base font-black uppercase tracking-wide text-black">Inbox is empty</h3>
          <p className="mt-1 text-xs font-medium text-neutral-600">
            Messages sent via your page&apos;s Contact Form will automatically appear here.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="border-2 border-dashed border-black bg-[#FAF8F5] p-8 text-center text-xs font-bold font-mono text-black">
          No submissions matching the &quot;{filter}&quot; filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* List column */}
          <div className="md:col-span-5 border-3 border-black bg-white divide-y-2 divide-black shadow-[5px_5px_0px_#000] overflow-hidden">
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
                  className={`cursor-pointer p-4 text-left transition-colors duration-140 ${
                    isSelected ? "bg-[#FFE600]/25 font-bold" : "hover:bg-[#FAF8F5]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate text-xs font-black uppercase text-black">
                      {item.form_data.name || "Anonymous"}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-neutral-500">{dateStr}</span>
                  </div>
                  <div className="truncate text-[11px] font-mono text-neutral-600 mt-0.5">
                    {item.form_data.email}
                  </div>
                  <p className="truncate text-xs font-medium text-neutral-800 mt-1">
                    {item.form_data.message}
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    {item.status === "new" && (
                      <span className="inline-block border border-black bg-[#7DD3FC] px-1.5 py-0.5 text-[9px] font-mono font-black uppercase text-black">
                        New
                      </span>
                    )}
                    {item.status === "read" && (
                      <span className="inline-block border border-black bg-[#A6FAE2] px-1.5 py-0.5 text-[9px] font-mono font-black uppercase text-black">
                        Read
                      </span>
                    )}
                    {item.status === "archived" && (
                      <span className="inline-block border border-black bg-neutral-200 px-1.5 py-0.5 text-[9px] font-mono font-black uppercase text-black">
                        Archived
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Details column */}
          <div className="md:col-span-7 border-3 border-black bg-white p-6 shadow-[5px_5px_0px_#000]">
            {selectedSubmission ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between border-b-2 border-black pb-4">
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-tight text-black">
                      {selectedSubmission.form_data.name || "Anonymous"}
                    </h3>
                    <a
                      href={`mailto:${selectedSubmission.form_data.email}`}
                      className="mt-1 inline-flex items-center gap-1 text-xs font-mono font-bold text-black underline hover:text-[#7C3AED]"
                    >
                      {selectedSubmission.form_data.email}
                      <ExternalLink className="h-3 w-3 stroke-[2.5]" />
                    </a>
                    <p className="mt-1.5 text-[11px] font-mono text-neutral-600">
                      Received on{" "}
                      {new Date(selectedSubmission.created_at).toLocaleString("en-US", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedSubmission.status !== "read" && (
                      <button
                        onClick={() => handleUpdateStatus(selectedSubmission.id, "read")}
                        title="Mark as Read"
                        className="border-2 border-black bg-white p-2 text-black shadow-[2px_2px_0px_#000] hover:bg-[#A6FAE2] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </button>
                    )}
                    {selectedSubmission.status !== "archived" ? (
                      <button
                        onClick={() => handleUpdateStatus(selectedSubmission.id, "archived")}
                        title="Archive"
                        className="border-2 border-black bg-white p-2 text-black shadow-[2px_2px_0px_#000] hover:bg-[#FFE600] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
                      >
                        <Archive className="h-3.5 w-3.5 stroke-[2.5]" />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleUpdateStatus(selectedSubmission.id, "read")}
                        title="Unarchive"
                        className="border-2 border-black bg-white px-2.5 py-1 text-xs font-black uppercase text-black shadow-[2px_2px_0px_#000] hover:bg-[#FFE600] transition-all duration-140"
                      >
                        Unarchive
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(selectedSubmission.id)}
                      title="Delete"
                      className="border-2 border-black bg-white p-2 text-black shadow-[2px_2px_0px_#000] hover:bg-[#FF6B8B] hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
                    >
                      <Trash2 className="h-3.5 w-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-black">
                    Message Body
                  </h4>
                  <div className="border-2 border-black bg-[#FAF8F5] p-4 text-xs font-mono font-medium leading-relaxed text-black shadow-[2px_2px_0px_#000] whitespace-pre-wrap">
                    {selectedSubmission.form_data.message}
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={`mailto:${selectedSubmission.form_data.email}?subject=${encodeURIComponent(
                      "Re: Your message via Linkdeck"
                    )}`}
                    className="inline-flex items-center gap-2 border-2 border-black bg-[#FFE600] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-140"
                  >
                    <Mail className="h-4 w-4 stroke-[2.5]" />
                    Reply via Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs font-mono font-bold text-neutral-500">
                Select a message on the left to read details.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
