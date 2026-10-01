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
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-black font-sans neo-grid selection:bg-[#FFE600] selection:text-black">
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
