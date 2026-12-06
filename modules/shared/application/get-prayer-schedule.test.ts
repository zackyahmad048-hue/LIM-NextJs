// modules/shared/application/get-prayer-schedule.test.ts
import { describe, it, expect, vi, afterEach } from 'vitest'
import { getPrayerScheduleData } from './get-prayer-schedule'
import { prisma } from '@/lib/prisma'

// Mock prisma
vi.mock('@/lib/prisma', () => ({
  prisma: {
    falakConfig: {
      findFirst: vi.fn(),
    },
    jadwalShalat: {
      findFirst: vi.fn(),
    },
  },
}))

const mockPrisma = prisma as unknown as {
  falakConfig: { findFirst: ReturnType<typeof vi.fn> }
  jadwalShalat: { findFirst: ReturnType<typeof vi.fn> }
}

describe('getPrayerScheduleData', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('returns null when no active falak config exists', async () => {
    mockPrisma.falakConfig.findFirst.mockResolvedValue(null)

    const result = await getPrayerScheduleData()

    expect(result.times).toBeNull()
    expect(result.location).toBeNull()
    expect(result.showCard).toBe(false)
  })

  it('returns null when no schedule for today', async () => {
    mockPrisma.falakConfig.findFirst.mockResolvedValue({
      id: 'c1',
      namaLokasi: 'Markaz Lirboyo Kota Kediri',
      isActive: true,
    })
    mockPrisma.jadwalShalat.findFirst.mockResolvedValue(null)

    const result = await getPrayerScheduleData()

    expect(result.times).toBeNull()
    expect(result.location).toBe('Markaz Lirboyo Kota Kediri')
    expect(result.showCard).toBe(false)
  })

  it('returns schedule when both config and schedule exist', async () => {
    const today = new Date()
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())

    mockPrisma.falakConfig.findFirst.mockResolvedValue({
      id: 'c1',
      namaLokasi: 'Kantor Urusan Halal Banjarmasin',
      isActive: true,
    })
    mockPrisma.jadwalShalat.findFirst.mockResolvedValue({
      id: 'j1',
      tanggal: todayOnly,
      subuh: '04:30',
      terbit: '06:00',
      dzuhur: '12:00',
      ashar: '15:30',
      maghrib: '18:00',
      isya: '19:30',
    })

    const result = await getPrayerScheduleData()

    expect(result.times).toEqual({
      subuh: '04:30',
      terbit: '06:00',
      dzuhur: '12:00',
      ashar: '15:30',
      maghrib: '18:00',
      isya: '19:30',
    })
    expect(result.location).toBe('Kantor Urusan Halal Banjarmasin')
    expect(result.showCard).toBe(true)
  })

  it('uses location from active config, not hardcoded', async () => {
    const today = new Date()
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())

    mockPrisma.falakConfig.findFirst.mockResolvedValue({
      id: 'c1',
      namaLokasi: 'Custom Location Name',
      isActive: true,
    })
    mockPrisma.jadwalShalat.findFirst.mockResolvedValue({
      id: 'j1',
      tanggal: todayOnly,
      subuh: '05:00',
      terbit: '06:30',
      dzuhur: '12:30',
      ashar: '16:00',
      maghrib: '18:30',
      isya: '20:00',
    })

    const result = await getPrayerScheduleData()

    expect(result.location).toBe('Custom Location Name')
    expect(result.location).not.toBe('Kediri')
    expect(result.location).not.toContain('Kediri')
  })

  it('hides card when config is inactive', async () => {
    // When looking for ACTIVE config, inactive one should not be found
    mockPrisma.falakConfig.findFirst.mockResolvedValue(null)

    const result = await getPrayerScheduleData()

    expect(result.showCard).toBe(false)
    expect(result.location).toBeNull()
  })

  it('queries for today date only (not time-specific)', async () => {
    mockPrisma.falakConfig.findFirst.mockResolvedValue({
      id: 'c1',
      namaLokasi: 'Location',
      isActive: true,
    })
    mockPrisma.jadwalShalat.findFirst.mockResolvedValue(null)

    await getPrayerScheduleData()

    // Verify query uses date-only matching (not time-specific)
    const jadwalCall = mockPrisma.jadwalShalat.findFirst.mock.calls[0][0]
    expect(jadwalCall.where.tanggal).toBeDefined()
  })
})