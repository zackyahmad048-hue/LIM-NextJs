import { prisma } from '@/lib/prisma'
import type { Role, AccountType } from '@/generated/client'
import { SAFARI_ROLE_ALLOWLIST, DashboardActor, buildDashboardActor, type DashboardBadgeCounts } from './shared-types'
import { getTenantContext } from '@/lib/tenant-context'
import { tenantUnitIdFilter } from '@/lib/tenant-query-helpers'

export type BadgeCountKey = 'taskQueue' | 'letters' | 'safari' | 'dakwah'

// Angka "menunggu tindakan" (satu sumber, dihitung sekali per pemanggilan).
// Cakupan filter sama dengan antrean tugas/badge; KPI memakai sebagian angka ini
// jika cakupannya sama (evaluasi WK, dakwah pending, safari pending).
export async function getPendingActionCounts(actor: DashboardActor): Promise<{
  letters: number
  evaluasiWk: number
  dakwah: number
  safari: number
  taskQueue: number
}> {
  const tenantContext = getTenantContext()
  const [letters, evaluasiWk, dakwah, safari] = await Promise.all([
    prisma.letter.count({
      where: {
        deletedAt: null,
        OR: [{ status: 'REVIEW' }, { status: 'APPROVED' }],
        ...tenantUnitIdFilter(tenantContext),
      },
    }),
    prisma.evaluasiKasus.count({
      where: { statusMediasi: 'MENUNGGU_PUSAT', ...tenantUnitIdFilter(tenantContext) },
    }),
    prisma.kontenDakwah.count({
      where: { status: 'PENDING_REVIEW', ...tenantUnitIdFilter(tenantContext) },
    }),
    SAFARI_ROLE_ALLOWLIST.has(actor.role)
      ? prisma.approvalJurnal.count({
          where: {
            isApproved: false,
            ...(tenantContext?.unitId ? { delegasi: { unitId: tenantContext.unitId } } : {}),
          },
        })
      : Promise.resolve(0),
  ])
  return { letters, evaluasiWk, dakwah, safari, taskQueue: letters + evaluasiWk + dakwah + safari }
}

// Aggregate badge counts from task queue and module-specific data
export async function getDashboardBadgeCounts(
  userId: string,
  role: Role,
  accountType?: AccountType | null,
): Promise<DashboardBadgeCounts> {
  const tenantContext = getTenantContext()
  const actor = buildDashboardActor(userId, role, accountType, tenantContext)
  const counts: DashboardBadgeCounts = {}
  const pending = await getPendingActionCounts(actor)

  if (pending.taskQueue > 0) {
    counts.taskQueue = pending.taskQueue
  }
  if (pending.letters > 0) {
    counts.letters = pending.letters
  }
  if (SAFARI_ROLE_ALLOWLIST.has(actor.role) && pending.safari > 0) {
    counts.safari = pending.safari
  }
  if (pending.dakwah > 0) {
    counts.dakwah = pending.dakwah
  }

  return Object.keys(counts).length > 0 ? counts : {}
}
