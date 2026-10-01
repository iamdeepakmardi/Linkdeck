import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { signOutAction } from "@/modules/auth/actions";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { dbUser } = await requireUser();

  // Find user's active page for preview link
  let userPage = null;
  try {
    userPage = await db.page.findFirst({
      where: { user_id: dbUser.id },
      select: { id: true, username: true, published: true },
    });
  } catch (error) {
    console.error("Failed to fetch user page for layout:", error);
  }

  const username = userPage?.username || dbUser.email.split("@")[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#070709] text-foreground selection:bg-purple-500 selection:text-white noise-bg">
      {/* Sleek Ambient Spotlight Gradient at Top */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-purple-900/15 via-indigo-900/10 to-transparent blur-3xl z-0" />

      {/* Dashboard Top Navigation */}
      <DashboardHeader
        username={username}
        userEmail={dbUser.email}
        userName={dbUser.name}
        hasPublishedPage={userPage?.published ?? false}
        signOutAction={signOutAction}
      />

      {/* Dashboard Body */}
      <main className="flex-1 relative z-10">{children}</main>
    </div>
  );
}
