// Application layer: orkestrasi tulis/baca laporan ke DB dev fresh-start.
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { LaporanInput, NomorLaporan, LaporanDetail } from '@/modules/fresh-start/domain/laporan.schema'

const pilihanPanitia = {
  select: { id: true, kodeIndeks: true, nama: true },
  orderBy: { kodeIndeks: 'asc' as const },
}

export async function listPanitiaSafari() {
  return freshPrisma.panitiaSafariDaerah.findMany(pilihanPanitia)
}

const pilihanBaris = {
  take: 20,
  orderBy: [{ periode: 'desc' as const }],
  select: {
    id: true,
    periode: true,
    status: true,
    panitiaSafariDaerah: { select: { id: true, kodeIndeks: true, nama: true } },
  },
}

export async function listLaporan(nomor: NomorLaporan) {
  switch (nomor) {
    case 1: return freshPrisma.laporanSafariI.findMany(pilihanBaris)
    case 2: return freshPrisma.laporanSafariII.findMany(pilihanBaris)
    case 3: return freshPrisma.laporanSafariIII.findMany(pilihanBaris)
    case 4: return freshPrisma.laporanSafariIV.findMany(pilihanBaris)
    case 5: return freshPrisma.laporanSafariV.findMany(pilihanBaris)
  }
}

export async function findLaporan(
  nomor: NomorLaporan,
  periode: string,
  panitiaSafariDaerahId?: string,
): Promise<LaporanDetail | null> {
  const select = {
    id: true,
    periode: true,
    status: true,
    panitiaSafariDaerah: { select: { id: true, kodeIndeks: true, nama: true } },
  } as const

  const LAPORAN_MODELS = {
    1: freshPrisma.laporanSafariI,
    2: freshPrisma.laporanSafariII,
    3: freshPrisma.laporanSafariIII,
    4: freshPrisma.laporanSafariIV,
    5: freshPrisma.laporanSafariV,
  }

  const result = await (LAPORAN_MODELS[nomor] as unknown as {
    findMany: (args: {
      where: { periode: string; panitiaSafariDaerahId?: string }
      select: typeof select
      orderBy: { updatedAt: 'desc' }[]
      take: number
    }) => Promise<LaporanDetail[]>
  }).findMany({
    // Kunci unik laporan adalah (panitia, periode); periode saja ambigu antar-panitia.
    where: { periode, ...(panitiaSafariDaerahId ? { panitiaSafariDaerahId } : {}) },
    select: select,
    orderBy: [{ updatedAt: 'desc' }],
    take: 1,
  })

  return result[0] ?? null
}

export async function saveLaporan1(input: LaporanInput<1>, createdById: string) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  // LaporanSafariI.createdById NOT NULL di DB production; update tidak menimpa pembuat awal.
  return freshPrisma.laporanSafariI.upsert({ where, create: { ...input, createdById }, update: input })
}

export async function saveLaporan2(input: LaporanInput<2>, createdById: string) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  return freshPrisma.laporanSafariII.upsert({ where, create: { ...input, createdById }, update: input })
}

export async function saveLaporan3(input: LaporanInput<3>, createdById: string) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  return freshPrisma.laporanSafariIII.upsert({ where, create: { ...input, createdById }, update: input })
}

export async function saveLaporan4(input: LaporanInput<4>, createdById: string) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  return freshPrisma.laporanSafariIV.upsert({ where, create: { ...input, createdById }, update: input })
}

export async function saveLaporan5(input: LaporanInput<5>, createdById: string) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  return freshPrisma.laporanSafariV.upsert({ where, create: { ...input, createdById }, update: input })
}
