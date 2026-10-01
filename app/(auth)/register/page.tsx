import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create Account — Linkdeck",
  description: "Start with links. Grow into a personal website with Linkdeck.",
};

export default function RegisterPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight text-foreground">Create an account</h1>
        <p className="text-sm text-theme-text-muted mt-1">
          Claim your link-in-bio page in seconds.
        </p>
      </div>

      <RegisterForm />
    </div>
  );
}
