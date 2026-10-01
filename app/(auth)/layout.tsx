import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full bg-[#070709] text-foreground selection:bg-purple-500 selection:text-white noise-bg">
      {/* Subtle top spotlight */}
      <div className="pointer-events-none fixed top-0 left-1/4 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-purple-900/15 to-transparent blur-3xl z-0" />

      {/* Left Pane (Form: ~45-50%, max 480px content, vertically centered) */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 relative z-10">
        <div className="mx-auto w-full max-w-[440px]">
          {children}
        </div>
      </div>

      {/* Right Pane (Hidden below 1024px: blurred live preview with overlay) */}
      <div className="hidden lg:relative lg:flex lg:w-1/2 overflow-hidden border-l border-white/10 bg-[#0a0a0f] items-center justify-center select-none pointer-events-none">
        {/* Scaled & blurred live preview */}
        <div className="relative h-full w-full opacity-40 blur-[2px] transition-opacity">
          <iframe
            src="/deepakmardi22"
            title="Linkdeck live preview background"
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        {/* Editorial overlay badge at bottom-left */}
        <div className="absolute bottom-8 left-8 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-[#0e0e13]/90 px-3.5 py-1.5 backdrop-blur-md text-xs font-mono text-neutral-300 shadow-xl">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>linkdeck.app/deepakmardi22 — live on edge</span>
        </div>
      </div>
    </main>
  );
}
