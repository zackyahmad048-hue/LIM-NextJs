// modules/safari/presentation/actions/get-safari-dashboard.action.ts
"use server";

import { getSession, runWithSessionTenant } from "@/lib/auth";
import { getSafariDashboardData } from "@/modules/safari/application/get-safari-dashboard";
import type { ActionResult } from "@/types/api";
import type { SafariDashboardData } from "@/modules/safari/domain/safari-dashboard.types";
import type { LIMSession } from "@/types/auth";
import { buildDashboardActor } from "@/modules/shared/application/shared-types";

export async function getSafariDashboardAction(): Promise<
  ActionResult<SafariDashboardData>
> {
  const session = (await getSession()) as LIMSession | null;
  if (!session) {
    return {
      success: false,
      error: "Unauthorized: Silakan login terlebih dahulu",
      code: "UNAUTHORIZED",
    };
  }

  const actor = buildDashboardActor(
    session.user.id,
    session.user.role,
    session.user.accountType
  );

  return runWithSessionTenant(session, async () => {
    try {
      const data = await getSafariDashboardData(actor);
      return { success: true, data };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("[getSafariDashboardAction]", message);
      return {
        success: false,
        error: "Data Dashboard Safari sedang tidak tersedia. Silakan coba lagi.",
        code: "INTERNAL_ERROR",
      };
    }
  });
}