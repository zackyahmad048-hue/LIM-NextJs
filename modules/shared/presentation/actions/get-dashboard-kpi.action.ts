// modules/shared/presentation/actions/get-dashboard-kpi.action.ts
"use server";

import { getSession, runWithSessionTenant } from "@/lib/auth";
import { getDashboardKpiData } from "@/modules/shared/presentation/queries/get-dashboard-kpi.query";
import type { ActionResult } from "@/types/api";
import type { LIMSession } from "@/types/auth";
import type { DashboardKpiResult } from "@/modules/shared/domain/kpi.types";

// Read-only: tidak memakai revalidatePath — halaman memanggil action saat render
// dan Next 16 (cacheComponents) melempar RevalidateDuringRenderError pada fase render.
// Data diambil per request, jadi selalu segar tanpa interval revalidasi.
export async function getDashboardKPIAction(): Promise<
  ActionResult<DashboardKpiResult>
> {
  const session = (await getSession()) as LIMSession | null;
  if (!session) {
    return {
      success: false,
      error: "Unauthorized: Silakan login terlebih dahulu",
      code: "UNAUTHORIZED",
    };
  }

  return runWithSessionTenant(session, async () => {
    try {
      const data = await getDashboardKpiData();
      return { success: true, data };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("[getDashboardKPIAction]", message);
      return {
        success: false,
        error: "Ringkasan dashboard sedang tidak tersedia. Silakan coba lagi.",
        code: "INTERNAL_ERROR",
      };
    }
  });
}
