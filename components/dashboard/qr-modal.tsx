"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, QrCode, X } from "lucide-react";

interface QrModalProps {
  url: string;
  username: string;
  isOpen: boolean;
  onClose: () => void;
}

export function QrModal({ url, username, isOpen, onClose }: QrModalProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [pngDataUrl, setPngDataUrl] = useState<string>("");

  useEffect(() => {
    if (!isOpen || !url) return;
    let active = true;

    Promise.all([
      QRCode.toString(url, {
        type: "svg",
        margin: 2,
        width: 240,
        color: { dark: "#000000", light: "#ffffff" },
      }),
      QRCode.toDataURL(url, {
        margin: 2,
        width: 512,
        color: { dark: "#000000", light: "#ffffff" },
      }),
    ])
      .then(([svg, png]) => {
        if (active) {
          setSvgMarkup(svg);
          setPngDataUrl(png);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [isOpen, url]);

  if (!isOpen) return null;

  const handleDownloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `linkdeck-${username}-qr.svg`;
    a.click();
    URL.revokeObjectURL(href);
  };

  const handleDownloadPng = () => {
    if (!pngDataUrl) return;
    const a = document.createElement("a");
    a.href = pngDataUrl;
    a.download = `linkdeck-${username}-qr.png`;
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl border-3 border-black bg-white p-6 text-black shadow-[8px_8px_0px_0px_#000000] space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-black pb-3">
          <div className="flex items-center gap-2">
            <QrCode className="h-4 w-4 stroke-[2.5]" />
            <h3 className="text-xs font-black uppercase tracking-wider">Share QR Code</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-7 w-7 rounded-lg border-2 border-black bg-[#FAF8F5] flex items-center justify-center cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="rounded-2xl border-3 border-black bg-white p-4 shadow-[4px_4px_0px_0px_#000]">
            {pngDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={pngDataUrl} alt={`QR code for ${url}`} className="h-48 w-48" />
            ) : (
              <div className="h-48 w-48 animate-pulse bg-[#FAF8F5]" />
            )}
          </div>
          <span className="text-xs font-mono font-bold text-black/70 break-all text-center">
            {url}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={!pngDataUrl}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-black bg-[#FFE600] px-3 py-2 text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>PNG</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadSvg}
            disabled={!svgMarkup}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-black bg-[#A6FAE2] px-3 py-2 text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>SVG</span>
          </button>
        </div>
      </div>
    </div>
  );
}
