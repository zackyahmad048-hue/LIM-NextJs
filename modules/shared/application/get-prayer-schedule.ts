// modules/shared/application/get-prayer-schedule.ts
// Shared query: prayer schedule for today (dashboard right column)
// Scoping handled by tenant context (RLS via unitId)
// Note: FalakConfig and JadwalShalat are global (no unitId field), so no tenant filtering needed

import { prisma } from '@/lib/prisma'
import type { PrayerScheduleResult } from '../domain/prayer-schedule.types'

export async function getPrayerScheduleData(): Promise<PrayerScheduleResult> {
  // Get today's date at midnight (for exact date matching)
  const today = new Date()
  const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())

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
    where: { tanggal: todayOnly },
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