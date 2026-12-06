// modules/shared/presentation/actions/get-dashboard-badge-counts.action.ts
"use server";

import { getSession, runWithSessionTenant } from "@/lib/auth";
import { getDashboardBadgeCounts } from "@/modules/shared/application/get-dashboard-badge-counts";
import type { ActionResult } from "@/types/api";
import type { DashboardBadgeCounts } from "@/modules/shared/application/get-dashboard-badge-counts";
import type { LIMSession } from "@/types/auth";

export async function getDashboardBadgeCountsAction(): Promise<
  ActionResult<DashboardBadgeCounts>
> {
  const session = (await getSession()) as LIMSession | null;
  if (!session) {
    return {
      success: false,
      error: "Unauthorized: Silakan login terlebih dahulu",
      code: "UNAUTHORIZED",
    };
  }

  const actor = {
    id: session.user.id,
    role: session.user.role,
    accountType: session.user.accountType,
  };

  return runWithSessionTenant(session, async () => {
    try {
      const data = await getDashboardBadgeCounts(actor);
      return { success: true, data };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("[getDashboardBadgeCountsAction]", message);
      return {
        success: false,
        error: "Data badge sedang tidak tersedia. Silakan coba lagi.",
        code: "INTERNAL_ERROR",
      };
    }
  });
}