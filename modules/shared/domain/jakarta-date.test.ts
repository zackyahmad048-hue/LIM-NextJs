import { describe, expect, it } from 'vitest'
import {
  getJakartaDateParts,
  getJakartaIsoWeek,
  jakartaDateKey,
  shiftJakartaDateKey,
  startOfJakartaDayUtc,
  startOfNextJakartaDayUtc,
  toJakartaCalendarDate,
} from './jakarta-date'

describe('jakarta-date', () => {
  it('05:00 WIB memakai tanggal kalender WIB (bukan hari sebelumnya di UTC)', () => {
    // 05:00 WIB 2026-12-06 = 22:00 UTC 2026-12-05
    const now = new Date('2026-12-05T22:00:00.000Z')

    expect(jakartaDateKey(now)).toBe('2026-12-06')
    expect(getJakartaDateParts(now)).toEqual({ year: 2026, month: 12, day: 6 })
    expect(startOfJakartaDayUtc(now)).toEqual(new Date('2026-12-05T17:00:00.000Z'))
    expect(startOfNextJakartaDayUtc(now)).toEqual(new Date('2026-12-06T17:00:00.000Z'))

    const cal = toJakartaCalendarDate(now)
    expect(cal.getFullYear()).toBe(2026)
    expect(cal.getMonth()).toBe(11) // Desember
    expect(cal.getDate()).toBe(6)
  })

  it('menangani pergantian tahun di WIB', () => {
    // 00:30 WIB 2026-01-01 = 17:30 UTC 2025-12-31
    const now = new Date('2025-12-31T17:30:00.000Z')
    expect(jakartaDateKey(now)).toBe('2026-01-01')
    expect(shiftJakartaDateKey('2026-01-01', -1)).toBe('2025-12-31')
  })

  it('getJakartaIsoWeek: Senin-Minggu, 05:00 WIB pakai hari WIB (bukan hari UTC sebelumnya)', () => {
    // 05:00 WIB 2026-01-01 (Kamis) = 22:00 UTC 2025-12-31 => minggu ISO 1 tahun ISO 2026
    const now = new Date('2025-12-31T22:00:00.000Z')
    expect(getJakartaIsoWeek(now)).toEqual({ minggu: 1, tahun: 2026 })
  })

  it('getJakartaIsoWeek: pergantian tahun (akhir tahun masuk minggu 1 tahun berikutnya)', () => {
    // 2025-12-29 (Senin) adalah hari pertama ISO week 1 tahun 2026
    expect(getJakartaIsoWeek(new Date('2025-12-29T00:00:00.000Z'))).toEqual({ minggu: 1, tahun: 2026 })
    // 2026-01-04 (Minggu) masih ISO week 1 tahun 2026
    expect(getJakartaIsoWeek(new Date('2026-01-04T00:00:00.000Z'))).toEqual({ minggu: 1, tahun: 2026 })
    // 2026-01-05 (Senin) mulai ISO week 2 tahun 2026
    expect(getJakartaIsoWeek(new Date('2026-01-05T00:00:00.000Z'))).toEqual({ minggu: 2, tahun: 2026 })
  })
})
