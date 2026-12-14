// modules/shared/application/get-prayer-schedule.ts
// Shared query: prayer schedule for today (dashboard right column)
// Scoping handled by tenant context (RLS via unitId)
// Note: FalakConfig and JadwalShalat are global (no unitId field), so no tenant filtering needed

import { prisma } from '@/lib/prisma'
import type { PrayerScheduleResult } from '../domain/prayer-schedule.types'
import { jakartaDateKey, utcMidnightForJakartaDateKey } from '../domain/jakarta-date'

export async function getPrayerScheduleData(now: Date = new Date()): Promise<PrayerScheduleResult> {
  // Tanggal "hari ini" harus mengikuti kalender Asia/Jakarta (WIB).
  // JadwalShalat.tanggal disimpan sebagai timestamp date-only (UTC midnight dari tanggal kalender).
  const today = utcMidnightForJakartaDateKey(jakartaDateKey(now))

  // Query active falak config (global - no unitId field)
  const config = await prisma.falakConfig.findFirst({
    where: { isActive: true },
    select: {
      id: true,
      namaLokasi: true,
    },
  })

  if (!config) {
    return {
      times: null,
      location: null,
      showCard: false,
    }
  }

  // Query prayer schedule for today (global - no unitId field)
  const jadwal = await prisma.jadwalShalat.findFirst({
    where: { tanggal: today },
    select: {
      subuh: true,
      terbit: true,
      dzuhur: true,
      ashar: true,
      maghrib: true,
      isya: true,
    },
  })

  if (!jadwal) {
    return {
      times: null,
      location: config.namaLokasi,
      showCard: false,
    }
  }

  return {
    times: {
      subuh: jadwal.subuh,
      terbit: jadwal.terbit,
      dzuhur: jadwal.dzuhur,
      ashar: jadwal.ashar,
      maghrib: jadwal.maghrib,
      isya: jadwal.isya,
    },
    location: config.namaLokasi,
    showCard: true,
  }
}
