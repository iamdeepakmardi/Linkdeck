"use client";

import React, { useState, useRef } from "react";
import { Check, Image as ImageIcon, Loader2, UploadCloud, X } from "lucide-react";

interface MediaPickerProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export function MediaPicker({ value, onChange, label }: MediaPickerProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [customUrl, setCustomUrl] = useState(value || "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        onChange(data.url);
        setCustomUrl(data.url);
        setIsOpen(false);
      }
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
          {label}
        </label>
      )}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setCustomUrl(e.target.value);
          }}
          placeholder="https://images.unsplash.com/..."
          className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-foreground focus:outline-none"
        />

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-theme-bg-subtle px-3 py-2 text-xs font-medium text-foreground hover:bg-border/60 transition"
        >
          <UploadCloud className="h-3.5 w-3.5" />
          <span>Upload</span>
        </button>
      </div>

      {/* Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-theme-text-muted" />
                <h4 className="text-xs font-bold text-foreground">Media Asset Picker</h4>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-theme-text-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {error && (
              <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-500">
                {error}
              </div>
            )}

            {/* Direct Upload Box */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-foreground/60 transition bg-theme-bg-subtle/40"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                onChange={handleFileUpload}
                className="hidden"
              />

              {isUploading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="h-8 w-8 animate-spin text-foreground" />
                  <span className="text-xs font-medium text-theme-text-muted">
                    Uploading to Supabase Storage...
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <UploadCloud className="h-8 w-8 text-theme-text-muted" />
                  <span className="text-xs font-semibold text-foreground">
                    Click to browse or drop an image
                  </span>
                  <span className="text-[10px] text-theme-text-muted">
                    JPEG, PNG, WebP, GIF, or SVG (max. 5MB)
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-xs text-theme-text-muted hover:text-foreground"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  onChange(customUrl);
                  setIsOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background hover:opacity-90"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Confirm URL</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
