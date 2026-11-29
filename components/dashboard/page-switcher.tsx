"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Copy, Layers, Plus, Trash2, X } from "lucide-react";
import {
  createPageAction,
  deletePageAction,
  duplicatePageAction,
} from "@/modules/pages/actions";

export interface PageSummary {
  id: string;
  username: string;
  title: string | null;
  published: boolean;
}

interface PageSwitcherProps {
  pages: PageSummary[];
  activePageId: string;
  basePath?: string;
}

export function PageSwitcher({
  pages,
  activePageId,
  basePath = "/dashboard",
}: PageSwitcherProps) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSelectPage = (pageId: string) => {
    router.push(`${basePath}?pageId=${encodeURIComponent(pageId)}`);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await createPageAction({ title, username });
      if (res.error) {
        setError(res.error);
        return;
      }
      setModalOpen(false);
      setTitle("");
      setUsername("");
      if (res.page) {
        router.push(`${basePath}?pageId=${encodeURIComponent(res.page.id)}`);
        router.refresh();
      }
    });
  };

  const handleDuplicate = () => {
    startTransition(async () => {
      const res = await duplicatePageAction(activePageId);
      if (res.success && res.page) {
        router.push(`${basePath}?pageId=${encodeURIComponent(res.page.id)}`);
        router.refresh();
      }
    });
  };

  const handleDelete = () => {
    if (pages.length <= 1) return;
    startTransition(async () => {
      const res = await deletePageAction(activePageId);
      if (res.success) {
        const remaining = pages.find((p) => p.id !== activePageId);
        router.push(
          remaining
            ? `${basePath}?pageId=${encodeURIComponent(remaining.id)}`
            : basePath
        );
        router.refresh();
      }
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-white px-2.5 py-1.5 shadow-[2px_2px_0px_0px_#000]">
        <Layers className="h-3.5 w-3.5 text-black" />
        <select
          value={activePageId}
          onChange={(e) => handleSelectPage(e.target.value)}
          aria-label="Select active Linkdeck page"
          className="bg-transparent text-xs font-mono font-black text-black focus:outline-none cursor-pointer"
        >
          {pages.map((p) => (
            <option key={p.id} value={p.id}>
              /{p.username} {p.published ? "●" : "(draft)"}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="inline-flex items-center gap-1 rounded-xl border-2 border-black bg-[#A6FAE2] px-3 py-1.5 text-xs font-black uppercase text-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
        <span>New Page</span>
      </button>

      <button
        type="button"
        onClick={handleDuplicate}
        disabled={isPending}
        title="Duplicate active page"
        className="inline-flex items-center gap-1 rounded-xl border-2 border-black bg-white px-2.5 py-1.5 text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000] hover:bg-[#FAF8F5] disabled:opacity-50 cursor-pointer"
      >
        <Copy className="h-3.5 w-3.5" />
      </button>

      {pages.length > 1 && (
        <button
          type="button"
          onClick={handleDelete}
          disabled={isPending}
          title="Delete active page"
          className="inline-flex items-center gap-1 rounded-xl border-2 border-black bg-white px-2.5 py-1.5 text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000] hover:bg-[#FF6B8B] disabled:opacity-50 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleCreate}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border-3 border-black bg-white p-6 text-black shadow-[8px_8px_0px_0px_#000] space-y-4"
          >
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <h3 className="text-sm font-black uppercase">Create New Linkdeck Page</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-7 w-7 rounded-lg border-2 border-black flex items-center justify-center"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {error && (
              <div className="rounded-xl border-2 border-black bg-[#FF6B8B] p-2.5 text-xs font-bold">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-black uppercase mb-1">Page Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Studio Portfolio"
                className="w-full rounded-xl border-2 border-black bg-[#FAF8F5] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase mb-1">Handle Slug</label>
              <div className="flex items-center rounded-xl border-2 border-black bg-[#FAF8F5] px-3">
                <span className="text-xs font-mono text-black/50 mr-1">linkdeck.dev/</span>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase())}
                  placeholder="studio-handle"
                  className="flex-1 bg-transparent py-2 text-sm font-mono font-bold focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-xl border-2 border-black bg-[#FFE600] py-2.5 text-xs font-black uppercase shadow-[3px_3px_0px_0px_#000] cursor-pointer"
            >
              {isPending ? "Creating..." : "Create Page"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
