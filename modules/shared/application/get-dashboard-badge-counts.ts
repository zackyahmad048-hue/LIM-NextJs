// modules/shared/application/get-dashboard-badge-counts.ts
import { prisma } from '@/lib/prisma'
import type { Role, AccountType } from '@/generated/client'
import { SAFARI_ROLE_ALLOWLIST, type DashboardActor } from './shared-types'
import { getTenantContext } from '@/lib/tenant-context'

// Badge count keys for sidebar navigation badges
export type BadgeCountKey = 'taskQueue' | 'letters' | 'safari' | 'dakwah'

export interface DashboardBadgeCounts {
  [key: string]: number | undefined
}

// Build the actor object from session data and tenant context
function buildActor(userId: string, role: Role, accountType?: AccountType | null): DashboardActor {
  const tenantContext = getTenantContext()
  return {
    id: userId,
    role,
    accountType: accountType ?? undefined,
    unitId: tenantContext?.unitId ?? null,
  }
}

// Get task queue count for summary badge (total pending items across all modules)
async function getTaskQueueCount(actor: DashboardActor): Promise<number> {
  const tenantContext = getTenantContext()

  // Count letters in REVIEW or APPROVED status
  const letterCount = await prisma.letter.count({
    where: {
      deletedAt: null,
      OR: [
        { status: 'REVIEW' },
        { status: 'APPROVED' },
      ],
      // Explicit unitId filter when actor has one
      ...(tenantContext?.unitId ? { unitId: tenantContext.unitId } : {}),
    },
  })

  // Count wajib-khidmah evaluasi MENUNGGU_PUSAT
  const wkCount = await prisma.evaluasiKasus.count({
    where: {
      statusMediasi: 'MENUNGGU_PUSAT',
      // Explicit unitId filter when actor has one
      ...(tenantContext?.unitId ? { unitId: tenantContext.unitId } : {}),
    },
  })

  // Count dakwah konten pending review
  const dakwahCount = await prisma.kontenDakwah.count({
    where: {
      status: 'PENDING_REVIEW',
      // Explicit unitId filter when actor has one
      ...(tenantContext?.unitId ? { unitId: tenantContext.unitId } : {}),
    },
  })

  // Count safari jurnal pending approval (only for certain roles)
  let safariCount = 0
  if (SAFARI_ROLE_ALLOWLIST.has(actor.role)) {
    safariCount = await prisma.approvalJurnal.count({
      where: {
        isApproved: false,
        // Explicit unitId filter via nested relation
        ...(tenantContext?.unitId
          ? {
              delegasi: {
                unitId: tenantContext.unitId,
              },
            }
          : {}),
      },
    })
  }

  return letterCount + wkCount + dakwahCount + safariCount
}

// Get letters pending/review count for Persuratan badge
// Reuses task-queue counts for letters instead of recounting
async function getLettersBadgeCount(tenantContext: ReturnType<typeof getTenantContext>): Promise<number> {
  const count = await prisma.letter.count({
    where: {
      deletedAt: null,
      OR: [
        { status: 'REVIEW' },
        { status: 'APPROVED' },
      ],
      // Explicit unitId filter when actor has one
      ...(tenantContext?.unitId ? { unitId: tenantContext.unitId } : {}),
    },
  })
  return count
}

// Get safari jurnal pending count for Safari badge
async function getSafariBadgeCount(tenantContext: ReturnType<typeof getTenantContext>): Promise<number> {
  const count = await prisma.approvalJurnal.count({
    where: {
      isApproved: false,
      // Explicit unitId filter via nested relation
      ...(tenantContext?.unitId
        ? {
            delegasi: {
              unitId: tenantContext.unitId,
            },
          }
        : {}),
    },
  })
  return count
}

// Get dakwah pending review count for Dakwah badge
async function getDakwahBadgeCount(tenantContext: ReturnType<typeof getTenantContext>): Promise<number> {
  const count = await prisma.kontenDakwah.count({
    where: {
      status: 'PENDING_REVIEW',
      // Explicit unitId filter when actor has one
      ...(tenantContext?.unitId ? { unitId: tenantContext.unitId } : {}),
    },
  })
  return count
}

// Aggregate badge counts from task queue and module-specific data
export async function getDashboardBadgeCounts(
  userId: string,
  role: Role,
  accountType?: AccountType | null,
): Promise<DashboardBadgeCounts> {
  const actor = buildActor(userId, role, accountType)
  const tenantContext = getTenantContext()
  const counts: DashboardBadgeCounts = {}

  // Task queue badge (Ringkasan) - only include if count > 0
  const taskQueueCount = await getTaskQueueCount(actor)
  if (taskQueueCount > 0) {
    counts.taskQueue = taskQueueCount
  }

  // Letters badge (Persuratan)
  const lettersCount = await getLettersBadgeCount(tenantContext)
  if (lettersCount > 0) {
    counts.letters = lettersCount
  }

  // Safari badge - only for authorized roles
  if (SAFARI_ROLE_ALLOWLIST.has(actor.role)) {
    const safariCount = await getSafariBadgeCount(tenantContext)
    if (safariCount > 0) {
      counts.safari = safariCount
    }
  }

  // Dakwah badge
  const dakwahCount = await getDakwahBadgeCount(tenantContext)
  if (dakwahCount > 0) {
    counts.dakwah = dakwahCount
  }

  // Return empty object if no counts (will be handled by undefined check in resolveGroups)
  return Object.keys(counts).length > 0 ? counts : {}
}