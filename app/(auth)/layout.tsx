import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full bg-background text-foreground selection:bg-foreground selection:text-background">
      {/* Left Pane (Form: ~45-50%, max 480px content, vertically centered) */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-[440px]">
          {children}
        </div>
      </div>

      {/* Right Pane (Hidden below 1024px: blurred live preview with overlay) */}
      <div className="hidden lg:relative lg:flex lg:w-1/2 overflow-hidden border-l border-border bg-theme-bg-subtle items-center justify-center select-none pointer-events-none">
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
        <div className="absolute bottom-8 left-8 z-10 flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 py-1.5 backdrop-blur-md text-xs font-mono text-theme-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>linkdeck.app/deepakmardi22 — live now.</span>
        </div>
      </div>
    </main>
  );
}

