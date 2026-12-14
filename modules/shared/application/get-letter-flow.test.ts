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
    // Referensi: 2026-12-06 17:00 WIB (10:00 UTC) => hari WIB = 2026-12-06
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
    const oldDate = new Date('2026-11-28T10:00:00.000Z') // 9 hari lalu, di luar jendela 7 hari

    mockPrisma.letter.findMany.mockResolvedValue([
      { id: 'l1', status: 'DIKETIK', createdAt: today },
      { id: 'l2', status: 'DIKETIK', createdAt: oldDate }, // Harus diabaikan
    ])

    const result = await getLetterFlowData(today)

    expect(result.totals.diketik).toBe(1)
  })

  it('only counts DIKETIK, REVIEW, APPROVED, SENT statuses (ARCHIVED excluded by query)', async () => {
    const today = new Date('2026-12-06T10:00:00.000Z')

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

  it('scopes query to 7 hari WIB termasuk hari ini dengan batas atas lt awal hari besok WIB', async () => {
    mockPrisma.letter.findMany.mockResolvedValue([])
    // 2026-12-06 10:00 UTC = 2026-12-06 17:00 WIB => hari ini WIB = 2026-12-06
    const now = new Date('2026-12-06T10:00:00.000Z')

    await getLetterFlowData(now)

    const callArgs = mockPrisma.letter.findMany.mock.calls[0][0]
    // Batas bawah: awal 2026-11-30 WIB = 2026-11-29T17:00:00Z (6 hari sebelum hari ini)
    expect(callArgs.where.createdAt.gte).toEqual(new Date('2026-11-29T17:00:00.000Z'))
    // Batas atas: lt awal 2026-12-07 WIB = 2026-12-06T17:00:00Z
    expect(callArgs.where.createdAt.lt).toEqual(new Date('2026-12-06T17:00:00.000Z'))
    expect(callArgs.where.createdAt.lte).toBeUndefined()
    expect(callArgs.select).toEqual({
      id: true,
      status: true,
      createdAt: true,
    })
  })

  it('returns days array sorted most recent first', async () => {
    mockPrisma.letter.findMany.mockResolvedValue([])

    const result = await getLetterFlowData(new Date('2026-12-06T10:00:00.000Z'))

    expect(result.days.length).toBe(7)
    for (let i = 1; i < result.days.length; i++) {
      expect(result.days[i - 1].date.localeCompare(result.days[i].date)).toBeGreaterThanOrEqual(0)
    }
  })

  it('mengelompokkan surat per hari kalender WIB (bukan UTC)', async () => {
    // now = 2026-12-06 17:00 WIB
    const now = new Date('2026-12-06T10:00:00.000Z')
    // 2026-12-06 15:00 WIB = 2026-12-06 08:00 UTC => hari WIB 2026-12-06
    const pagiWib = new Date('2026-12-06T08:00:00.000Z')
    // 2026-12-06 23:30 WIB = 2026-12-06 16:30 UTC => masih hari WIB 2026-12-06
    const malamWib = new Date('2026-12-06T16:30:00.000Z')
    // 2026-12-07 03:00 WIB = 2026-12-06 20:00 UTC => hari WIB 2026-12-07 (bukan 06)
    const lewatTengahMalamUtcTapiWibBesok = new Date('2026-12-06T20:00:00.000Z')

    mockPrisma.letter.findMany.mockResolvedValue([
      { id: 'l1', status: 'DIKETIK', createdAt: pagiWib },
      { id: 'l2', status: 'DIKETIK', createdAt: malamWib },
      { id: 'l3', status: 'SENT', createdAt: lewatTengahMalamUtcTapiWibBesok },
    ])

    const result = await getLetterFlowData(now)

    const day06 = result.days.find((d) => d.date === '2026-12-06')
    const day07 = result.days.find((d) => d.date === '2026-12-07')
    expect(day06?.diketik).toBe(2)
    expect(day06?.terkirim).toBe(0)
    // Yang 20:00 UTC itu sudah 7 Des WIB, tapi jendela (hari ini=06) tidak memuat 07; ia tak boleh masuk hitungan 06.
    expect(day07).toBeUndefined()
    expect(result.totals.terkirim).toBe(0)
  })

  it('pukul 05:00 WIB masih hari WIB yang sama (meski hari sebelumnya di UTC) dan surat hari ini masuk', async () => {
    // 05:00 WIB 2026-12-06 = 22:00 UTC 2026-12-05
    const now = new Date('2026-12-05T22:00:00.000Z')
    // Surat dibuat 01:00 WIB 2026-12-06 = 18:00 UTC 2026-12-05 => hari ini WIB
    const suratHariIni = new Date('2026-12-05T18:00:00.000Z')

    mockPrisma.letter.findMany.mockResolvedValue([
      { id: 'l1', status: 'DIKETIK', createdAt: suratHariIni },
    ])

    const result = await getLetterFlowData(now)

    // Jendela harus berakhir di hari WIB 2026-12-06 (hari ini WIB), bukan 2026-12-05
    expect(result.days[0].date).toBe('2026-12-06')
    expect(result.days[6].date).toBe('2026-11-30')
    expect(result.days.find((d) => d.date === '2026-12-06')?.diketik).toBe(1)
    expect(result.totals.diketik).toBe(1)

    const callArgs = mockPrisma.letter.findMany.mock.calls[0][0]
    // gte awal 2026-11-30 WIB = 2026-11-29T17:00:00Z
    expect(callArgs.where.createdAt.gte).toEqual(new Date('2026-11-29T17:00:00.000Z'))
    // lt awal 2026-12-07 WIB = 2026-12-06T17:00:00Z
    expect(callArgs.where.createdAt.lt).toEqual(new Date('2026-12-06T17:00:00.000Z'))
  })

  it('menangani pergantian tahun (window WIB melintasi tahun baru)', async () => {
    // 02:00 WIB 2026-01-02 = 19:00 UTC 2026-01-01
    const now = new Date('2026-01-01T19:00:00.000Z')
    const suratTahunBaru = new Date('2026-01-01T18:00:00.000Z') // 01:00 WIB 2026-01-02
    const suratTahunLama = new Date('2025-12-31T10:00:00.000Z') // 17:00 WIB 2025-12-31

    mockPrisma.letter.findMany.mockResolvedValue([
      { id: 'l1', status: 'SENT', createdAt: suratTahunBaru },
      { id: 'l2', status: 'DIKETIK', createdAt: suratTahunLama },
    ])

    const result = await getLetterFlowData(now)

    expect(result.days[0].date).toBe('2026-01-02')
    expect(result.days[6].date).toBe('2025-12-27')
    expect(result.days.find((d) => d.date === '2026-01-02')?.terkirim).toBe(1)
    expect(result.days.find((d) => d.date === '2025-12-31')?.diketik).toBe(1)

    const callArgs = mockPrisma.letter.findMany.mock.calls[0][0]
    expect(callArgs.where.createdAt.gte).toEqual(new Date('2025-12-26T17:00:00.000Z'))
    expect(callArgs.where.createdAt.lt).toEqual(new Date('2026-01-02T17:00:00.000Z'))
  })
})
