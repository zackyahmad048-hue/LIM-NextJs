// modules/shared/presentation/actions/get-task-queue.action.ts
"use server";

import { getSession, runWithSessionTenant } from "@/lib/auth";
import { getTaskQueueData } from "@/modules/shared/application/get-task-queue";
import type { ActionResult } from "@/types/api";
import type { TaskQueueData } from "@/modules/shared/domain/task-queue.types";
import type { LIMSession } from "@/types/auth";
import { buildDashboardActor } from "@/modules/shared/application/shared-types";

// Read-only: data fetched during render; no revalidatePath needed
export async function getTaskQueueAction(): Promise<
  ActionResult<TaskQueueData>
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
      const data = await getTaskQueueData(actor);
      return { success: true, data };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("[getTaskQueueAction]", message);
      return {
        success: false,
        error: "Data Kotak Tugas sedang tidak tersedia. Silakan coba lagi.",
        code: "INTERNAL_ERROR",
      };
    }
  });
}