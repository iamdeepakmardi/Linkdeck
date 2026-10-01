import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-bold tracking-tight text-xl text-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background text-sm font-mono">
              LD
            </span>
            Linkdeck
          </Link>
        </div>

        <div className="rounded-2xl border border-border bg-theme-bg-subtle/50 p-6 sm:p-8 backdrop-blur shadow-sm">
          {children}
        </div>
      </div>
    </main>
  );
}
