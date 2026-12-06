// modules/shared/application/get-dashboard-badge-counts.ts
import { prisma } from '@/lib/prisma'
import type { Role, AccountType } from '@/generated/client'

interface BadgeCountsActor {
  id: string
  role: Role
  accountType?: AccountType
}

// Badge count keys for sidebar navigation badges
export type BadgeCountKey = 'taskQueue' | 'letters' | 'safari' | 'dakwah'

export interface DashboardBadgeCounts {
  [key: string]: number | undefined
}

// Get task queue count for summary badge (total pending items across all modules)
async function getTaskQueueCount(actor: BadgeCountsActor): Promise<number> {
  // Count letters in REVIEW or APPROVED status
  const letterCount = await prisma.letter.count({
    where: {
      deletedAt: null,
      OR: [
        { status: 'REVIEW' },
        { status: 'APPROVED' },
      ],
    },
  })
  
  // Count wajib-khidmah evaluasi MENUNGGU_PUSAT
  const wkCount = await prisma.evaluasiKasus.count({
    where: { statusMediasi: 'MENUNGGU_PUSAT' },
  })
  
  // Count dakwah konten pending review
  const dakwahCount = await prisma.kontenDakwah.count({
    where: { status: 'PENDING_REVIEW' },
  })
  
  // Count safari jurnal pending approval (only for certain roles)
  let safariCount = 0
  if (['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH'].includes(actor.role)) {
    safariCount = await prisma.approvalJurnal.count({
      where: { isApproved: false },
    })
  }
  
  return letterCount + wkCount + dakwahCount + safariCount
}

// Get letters pending/review count for Persuratan badge
async function getLettersBadgeCount(): Promise<number> {
  const count = await prisma.letter.count({
    where: {
      deletedAt: null,
      OR: [
        { status: 'REVIEW' },
        { status: 'APPROVED' },
      ],
    },
  })
  return count
}

// Get safari jurnal pending count for Safari badge
async function getSafariBadgeCount(actor: BadgeCountsActor): Promise<number> {
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH'].includes(actor.role)) {
    return 0
  }
  const count = await prisma.approvalJurnal.count({
    where: { isApproved: false },
  })
  return count
}

// Get dakwah pending review count for Dakwah badge
async function getDakwahBadgeCount(): Promise<number> {
  const count = await prisma.kontenDakwah.count({
    where: { status: 'PENDING_REVIEW' },
  })
  return count
}

// Aggregate badge counts from task queue and module-specific data
export async function getDashboardBadgeCounts(
  actor: BadgeCountsActor,
): Promise<DashboardBadgeCounts> {
  const counts: DashboardBadgeCounts = {}
  
  // Task queue badge (Ringkasan) - only include if count > 0
  const taskQueueCount = await getTaskQueueCount(actor)
  if (taskQueueCount > 0) {
    counts.taskQueue = taskQueueCount
  }
  
  // Letters badge (Persuratan)
  const lettersCount = await getLettersBadgeCount()
  if (lettersCount > 0) {
    counts.letters = lettersCount
  }
  
  // Safari badge
  const safariCount = await getSafariBadgeCount(actor)
  if (safariCount > 0) {
    counts.safari = safariCount
  }
  
  // Dakwah badge
  const dakwahCount = await getDakwahBadgeCount()
  if (dakwahCount > 0) {
    counts.dakwah = dakwahCount
  }
  
  // Return empty object if no counts (will be handled by undefined check in resolveGroups)
  return Object.keys(counts).length > 0 ? counts : {}
}