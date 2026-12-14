// modules/shared/application/get-letter-flow.ts
// Shared query: letter flow counts for last 7 days (dashboard right column)
// Scoping handled by tenant context (RLS via unitId)

import { prisma } from '@/lib/prisma'
import type { LetterStatus } from '@/generated/client'
import { LETTER_FLOW_STATUS } from '../domain/letter-flow.types'
import { getTenantContext } from '@/lib/tenant-context'
import { tenantUnitIdFilter } from '@/lib/tenant-query-helpers'
import {
  jakartaDateKey,
  jakartaDateKeysBackward,
  startOfJakartaDayUtc,
  startOfNextJakartaDayUtc,
} from '../domain/jakarta-date'

const DAY_MS = 24 * 60 * 60 * 1000

export async function getLetterFlowData(now: Date = new Date()) {
  // 7 hari kalender Asia/Jakarta termasuk hari ini.
  const dayKeys = jakartaDateKeysBackward(now, 7)
  const windowStart = new Date(startOfJakartaDayUtc(now).getTime() - 6 * DAY_MS)
  const windowEndExclusive = startOfNextJakartaDayUtc(now)

  // Get tenant context for unitId scoping
  const tenantContext = getTenantContext()

  // Cast LETTER_FLOW_STATUS to specific enum type for Prisma compatibility
  const statusArray: LetterStatus[] = [...LETTER_FLOW_STATUS] as LetterStatus[]

  // Query letters within 7-day window, scoped by tenant context (unitId)
  const letters = await prisma.letter.findMany({
    where: {
      deletedAt: null,
      createdAt: {
        gte: windowStart,
        lt: windowEndExclusive,
      },
      status: {
        in: statusArray,
      },
      // Explicit unitId filter when actor has one (not OWNER/Central roles)
      ...tenantUnitIdFilter(tenantContext),
    },
    select: {
      id: true,
      status: true,
      createdAt: true,
    },
    orderBy: { createdAt: 'desc' },
  })

  // Initialize 7 days with zero counts
  const daysMap = new Map<string, { diketik: number; review: number; approved: number; terkirim: number }>()
  for (const dateKey of dayKeys) {
    daysMap.set(dateKey, { diketik: 0, review: 0, approved: 0, terkirim: 0 })
  }

  // Count letters by date and status
  const totals = { diketik: 0, review: 0, approved: 0, terkirim: 0 }

  // Status to key mapping
  const statusKeyMap: Record<LetterStatus, keyof typeof totals> = {
    DIKETIK: 'diketik',
    REVIEW: 'review',
    APPROVED: 'approved',
    SENT: 'terkirim',
    ARCHIVED: 'terkirim', // Should not happen due to where clause
  }

  for (const letter of letters) {
    const dateKey = jakartaDateKey(letter.createdAt)
    const dayCounts = daysMap.get(dateKey)
    if (!dayCounts) continue

    const statusKey = statusKeyMap[letter.status]
    if (!statusKey) continue

    dayCounts[statusKey]++
    totals[statusKey]++
  }

  // Build days array, most recent first
  const days = Array.from(daysMap.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([date, counts]) => ({
      date,
      ...counts,
    }))

  return {
    days,
    totals,
  }
}
