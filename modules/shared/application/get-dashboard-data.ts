import { runWithSessionTenant } from '@/lib/auth'
import { getDashboardKpiData } from '@/modules/shared/presentation/queries/get-dashboard-kpi.query'
import { getTaskQueueData } from '@/modules/shared/application/get-task-queue'
import { getLetterFlowData } from '@/modules/shared/application/get-letter-flow'
import { getPrayerScheduleData } from '@/modules/shared/application/get-prayer-schedule'
import { getOwnerDashboardExtras } from '@/modules/shared/application/get-owner-dashboard-extras'
import { buildDashboardActor } from '@/modules/shared/application/shared-types'
import type { Role, AccountType } from '@/generated/client'
import type { LIMSession } from '@/types/auth'
import type { DashboardKpiResult } from '@/modules/shared/domain/kpi.types'
import type { TaskQueueData } from '@/modules/shared/domain/task-queue.types'
import type { LetterFlowResult } from '@/modules/shared/domain/letter-flow.types'
import type { PrayerScheduleResult } from '@/modules/shared/domain/prayer-schedule.types'
import type { OwnerDashboardExtras } from '@/modules/shared/application/get-owner-dashboard-extras'

export interface DashboardData {
  kpi: DashboardKpiResult | null
  kpiError: string | null
  taskQueue: TaskQueueData['rows'] | undefined
  letterFlow: LetterFlowResult
  prayerSchedule: PrayerScheduleResult
  ownerExtras: OwnerDashboardExtras | null
}

export async function getDashboardData(session: LIMSession): Promise<DashboardData> {
  const role = session.user.role as Role
  const actor = buildDashboardActor(session.user.id, role, session.user.accountType as AccountType | undefined)

  return runWithSessionTenant(session, async () => {
    const [kpiResult, taskQueueResult, letterFlowResult, prayerScheduleResult, ownerExtras] =
      await Promise.all([
        getDashboardKpiData()
          .then((data) => ({ success: true as const, data }))
          .catch((error: unknown) => {
            const message = error instanceof Error ? error.message : String(error)
            console.error('[getDashboardData:kpi]', message)
            return {
              success: false as const,
              error: 'Ringkasan dashboard sedang tidak tersedia. Silakan coba lagi.',
            }
          }),
        getTaskQueueData(actor)
          .then((data) => ({ success: true as const, data }))
          .catch((error: unknown) => {
            const message = error instanceof Error ? error.message : String(error)
            console.error('[getDashboardData:taskQueue]', message)
            return {
              success: false as const,
              error: 'Data Kotak Tugas sedang tidak tersedia. Silakan coba lagi.',
            }
          }),
        getLetterFlowData(),
        getPrayerScheduleData(),
        role === 'OWNER' ? getOwnerDashboardExtras() : Promise.resolve(null),
      ])

    return {
      kpi: kpiResult.success ? kpiResult.data : null,
      kpiError: kpiResult.success ? null : kpiResult.error,
      taskQueue: taskQueueResult.success ? taskQueueResult.data.rows : undefined,
      letterFlow: letterFlowResult,
      prayerSchedule: prayerScheduleResult,
      ownerExtras,
    }
  })
}
