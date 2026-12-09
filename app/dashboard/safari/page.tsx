// app/dashboard/safari/page.tsx
import { getSession, runWithSessionTenant, withModuleGuard } from "@/lib/auth";
import { getSafariDashboardAction } from "@/modules/safari/presentation/actions/get-safari-dashboard.action";
import { SafariDashboardClient } from "./safari-dashboard-client";

export const instant = false;

export default async function SafariDashboardPage() {
  const dashboardResult = await withModuleGuard("safari", "read", async () => {
    return getSafariDashboardAction();
  });

  if (dashboardResult === null) {
    return null; // withModuleGuard handles redirect
  }

  if (!dashboardResult.success || !dashboardResult.data) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-6 text-destructive">
          Gagal memuat dashboard: {dashboardResult.error ?? "Unknown error"}
        </div>
      </div>
    );
  }

  return <SafariDashboardClient data={dashboardResult.data} />;
}