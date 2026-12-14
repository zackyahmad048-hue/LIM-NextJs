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

    const result = await getPrayerScheduleData(new Date('2026-12-06T10:00:00.000Z'))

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

    const result = await getPrayerScheduleData(new Date('2026-12-06T10:00:00.000Z'))

    expect(result.times).toBeNull()
    expect(result.location).toBe('Markaz Lirboyo Kota Kediri')
    expect(result.showCard).toBe(false)
  })

  it('returns schedule when both config and schedule exist', async () => {
    mockPrisma.falakConfig.findFirst.mockResolvedValue({
      id: 'c1',
      namaLokasi: 'Kantor Urusan Halal Banjarmasin',
      isActive: true,
    })
    mockPrisma.jadwalShalat.findFirst.mockResolvedValue({
      id: 'j1',
      subuh: '04:30',
      terbit: '06:00',
      dzuhur: '12:00',
      ashar: '15:30',
      maghrib: '18:00',
      isya: '19:30',
    })

    const result = await getPrayerScheduleData(new Date('2026-12-06T10:00:00.000Z'))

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
    mockPrisma.falakConfig.findFirst.mockResolvedValue({
      id: 'c1',
      namaLokasi: 'Custom Location Name',
      isActive: true,
    })
    mockPrisma.jadwalShalat.findFirst.mockResolvedValue({
      id: 'j1',
      subuh: '05:00',
      terbit: '06:30',
      dzuhur: '12:30',
      ashar: '16:00',
      maghrib: '18:30',
      isya: '20:00',
    })

    const result = await getPrayerScheduleData(new Date('2026-12-06T10:00:00.000Z'))

    expect(result.location).toBe('Custom Location Name')
    expect(result.location).not.toBe('Kediri')
    expect(result.location).not.toContain('Kediri')
  })

  it('hides card when config is inactive', async () => {
    mockPrisma.falakConfig.findFirst.mockResolvedValue(null)

    const result = await getPrayerScheduleData(new Date('2026-12-06T10:00:00.000Z'))

    expect(result.showCard).toBe(false)
    expect(result.location).toBeNull()
  })

  it('pukul 05:00 WIB memakai tanggal kalender WIB (bukan hari UTC sebelumnya)', async () => {
    mockPrisma.falakConfig.findFirst.mockResolvedValue({
      id: 'c1',
      namaLokasi: 'Lokasi',
      isActive: true,
    })
    mockPrisma.jadwalShalat.findFirst.mockResolvedValue(null)

    // 05:00 WIB 2026-12-06 = 22:00 UTC 2026-12-05
    await getPrayerScheduleData(new Date('2026-12-05T22:00:00.000Z'))

    const jadwalCall = mockPrisma.jadwalShalat.findFirst.mock.calls[0][0]
    // JadwalShalat.tanggal disimpan sebagai UTC midnight dari tanggal kalender (date-only).
    expect(jadwalCall.where.tanggal).toEqual(new Date('2026-12-06T00:00:00.000Z'))
  })

  it('pergantian tahun WIB memakai tanggal kalender WIB', async () => {
    mockPrisma.falakConfig.findFirst.mockResolvedValue({
      id: 'c1',
      namaLokasi: 'Lokasi',
      isActive: true,
    })
    mockPrisma.jadwalShalat.findFirst.mockResolvedValue(null)

    // 00:30 WIB 2026-01-01 = 17:30 UTC 2025-12-31
    await getPrayerScheduleData(new Date('2025-12-31T17:30:00.000Z'))

    const jadwalCall = mockPrisma.jadwalShalat.findFirst.mock.calls[0][0]
    expect(jadwalCall.where.tanggal).toEqual(new Date('2026-01-01T00:00:00.000Z'))
  })
})
