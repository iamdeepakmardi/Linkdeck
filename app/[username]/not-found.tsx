import Link from "next/link";
import { UserX } from "lucide-react";

export default function UserNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <div className="mx-auto max-w-sm rounded-2xl border border-border bg-theme-bg-subtle p-8 shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-background border border-border">
          <UserX className="h-5 w-5 text-theme-text-muted" />
        </div>
        <h1 className="text-xl font-semibold text-foreground">User Not Found</h1>
        <p className="mt-2 text-sm text-theme-text-muted">
          The requested Linkdeck page doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6 border-t border-border pt-4">
          <Link
            href="/"
            className="text-xs font-medium text-foreground hover:underline"
          >
            Claim this username on Linkdeck →
          </Link>
        </div>
      </div>
    </main>
  );
}
