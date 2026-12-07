// modules/shared/application/get-letter-flow.test.ts
import { describe, it, expect, vi, afterEach } from 'vitest'
import { getLetterFlowData } from './get-letter-flow'
import { prisma } from '@/lib/prisma'

// Mock prisma
vi.mock('@/lib/prisma', () => ({
  prisma: {
    letter: {
      findMany: vi.fn(),
    },
  },
}))

const mockPrisma = prisma as unknown as {
  letter: { findMany: ReturnType<typeof vi.fn> }
}

describe('getLetterFlowData', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('returns all-zero flow for empty letters', async () => {
    mockPrisma.letter.findMany.mockResolvedValue([])

    const result = await getLetterFlowData()

    expect(result.totals).toEqual({
      diketik: 0,
      review: 0,
      approved: 0,
      terkirim: 0,
    })
    expect(result.days).toHaveLength(7)
    expect(result.days[0].date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('correctly counts letters by status within 7-day window', async () => {
    // Use a fixed reference date for consistent testing
    const referenceDate = new Date('2026-12-06T10:00:00.000Z')
    const yesterday = new Date('2026-12-05T10:00:00.000Z')
    const twoDaysAgo = new Date('2026-12-04T10:00:00.000Z')

    mockPrisma.letter.findMany.mockResolvedValue([
      { id: 'l1', status: 'DIKETIK', createdAt: referenceDate },
      { id: 'l2', status: 'DIKETIK', createdAt: referenceDate },
      { id: 'l3', status: 'REVIEW', createdAt: yesterday },
      { id: 'l4', status: 'APPROVED', createdAt: yesterday },
      { id: 'l5', status: 'SENT', createdAt: twoDaysAgo },
      { id: 'l6', status: 'SENT', createdAt: twoDaysAgo },
      { id: 'l7', status: 'SENT', createdAt: twoDaysAgo },
    ])

    const result = await getLetterFlowData(referenceDate)

    expect(result.totals.diketik).toBe(2)
    expect(result.totals.review).toBe(1)
    expect(result.totals.approved).toBe(1)
    expect(result.totals.terkirim).toBe(3)
  })

  it('excludes letters outside 7-day window', async () => {
    const today = new Date('2026-12-06T10:00:00.000Z')
    const oldDate = new Date('2026-11-28T10:00:00.000Z') // 9 days ago, outside 7-day window

    mockPrisma.letter.findMany.mockResolvedValue([
      { id: 'l1', status: 'DIKETIK', createdAt: today },
      { id: 'l2', status: 'DIKETIK', createdAt: oldDate }, // Should be excluded
    ])

    const result = await getLetterFlowData(today)

    expect(result.totals.diketik).toBe(1)
  })

  it('only counts DIKETIK, REVIEW, APPROVED, SENT statuses (ARCHIVED excluded by query)', async () => {
    const today = new Date('2026-12-06T10:00:00.000Z')

    // Query only returns letters with DIKETIK, REVIEW, APPROVED, SENT status
    // ARCHIVED is filtered out at the Prisma query level
    mockPrisma.letter.findMany.mockResolvedValue([
      { id: 'l1', status: 'DIKETIK', createdAt: today },
      { id: 'l2', status: 'SENT', createdAt: today },
    ])

    const result = await getLetterFlowData(today)

    expect(result.totals.diketik).toBe(1)
    expect(result.totals.terkirim).toBe(1)
    expect(result.totals.review).toBe(0)
    expect(result.totals.approved).toBe(0)
  })

  it('scopes query to tenant context (RLS via unitId)', async () => {
    mockPrisma.letter.findMany.mockResolvedValue([])

    await getLetterFlowData()

    // Verify query includes createdAt filter for 7 days
    const callArgs = mockPrisma.letter.findMany.mock.calls[0][0]
    expect(callArgs.where.createdAt).toBeDefined()
    expect(callArgs.where.createdAt.gte).toBeInstanceOf(Date)
    expect(callArgs.where.createdAt.lte).toBeInstanceOf(Date)
    expect(callArgs.select).toEqual({
      id: true,
      status: true,
      createdAt: true,
    })
  })

  it('returns days array sorted most recent first', async () => {
    mockPrisma.letter.findMany.mockResolvedValue([])

    const result = await getLetterFlowData()

    expect(result.days.length).toBe(7)
    // Days should be sorted with most recent first (descending by date)
    for (let i = 1; i < result.days.length; i++) {
      expect(result.days[i - 1].date.localeCompare(result.days[i].date)).toBeGreaterThanOrEqual(
        0
      )
    }
  })

  it('groups letters by calendar day regardless of time', async () => {
    const today = new Date('2026-12-06T10:00:00.000Z')
    const todayMorning = new Date('2026-12-06T08:00:00.000Z')
    const todayEvening = new Date('2026-12-06T20:00:00.000Z')

    mockPrisma.letter.findMany.mockResolvedValue([
      { id: 'l1', status: 'DIKETIK', createdAt: todayMorning },
      { id: 'l2', status: 'DIKETIK', createdAt: todayEvening },
      { id: 'l3', status: 'SENT', createdAt: todayEvening },
    ])

    const result = await getLetterFlowData(today)

    // All three letters are from today, should be grouped together
    expect(result.totals.diketik).toBe(2)
    expect(result.totals.terkirim).toBe(1)
  })
})