import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-form";

export const metadata: Metadata = {
  title: "Reset Password — Linkdeck",
  description: "Recover access to your Linkdeck account.",
};

export default function ResetPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight text-foreground">Reset password</h1>
        <p className="text-sm text-theme-text-muted mt-1">
          Enter your email to receive recovery instructions.
        </p>
      </div>

      <ResetPasswordForm />
    </div>
  );
}
