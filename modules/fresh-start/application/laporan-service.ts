// Application layer: orkestrasi tulis/baca laporan ke DB dev fresh-start.
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { FreshDb } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { LaporanInput, NomorLaporan, LaporanDetail } from '@/modules/fresh-start/domain/laporan.schema'

const pilihanPanitia = {
  select: { id: true, kodeIndeks: true, nama: true },
  orderBy: { kodeIndeks: 'asc' as const },
}

export async function listPanitiaSafari(db: FreshDb = freshPrisma) {
  return db.panitiaSafariDaerah.findMany(pilihanPanitia)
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

export async function listLaporan(nomor: NomorLaporan, db: FreshDb = freshPrisma) {
  switch (nomor) {
    case 1: return db.laporanSafariI.findMany(pilihanBaris)
    case 2: return db.laporanSafariII.findMany(pilihanBaris)
    case 3: return db.laporanSafariIII.findMany(pilihanBaris)
    case 4: return db.laporanSafariIV.findMany(pilihanBaris)
    case 5: return db.laporanSafariV.findMany(pilihanBaris)
  }
}

export async function findLaporan(
  nomor: NomorLaporan,
  periode: string,
  panitiaSafariDaerahId?: string,
  db: FreshDb = freshPrisma,
): Promise<LaporanDetail | null> {
  const select = {
    id: true,
    periode: true,
    status: true,
    panitiaSafariDaerah: { select: { id: true, kodeIndeks: true, nama: true } },
  } as const

  const LAPORAN_MODELS = {
    1: db.laporanSafariI,
    2: db.laporanSafariII,
    3: db.laporanSafariIII,
    4: db.laporanSafariIV,
    5: db.laporanSafariV,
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

export async function saveLaporan1(input: LaporanInput<1>, createdById: string, db: FreshDb = freshPrisma) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  // LaporanSafariI.createdById NOT NULL di DB production; update tidak menimpa pembuat awal.
  return db.laporanSafariI.upsert({ where, create: { ...input, createdById }, update: input })
}

export async function saveLaporan2(input: LaporanInput<2>, createdById: string, db: FreshDb = freshPrisma) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  return db.laporanSafariII.upsert({ where, create: { ...input, createdById }, update: input })
}

export async function saveLaporan3(input: LaporanInput<3>, createdById: string, db: FreshDb = freshPrisma) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  return db.laporanSafariIII.upsert({ where, create: { ...input, createdById }, update: input })
}

export async function saveLaporan4(input: LaporanInput<4>, createdById: string, db: FreshDb = freshPrisma) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  return db.laporanSafariIV.upsert({ where, create: { ...input, createdById }, update: input })
}

export async function saveLaporan5(input: LaporanInput<5>, createdById: string, db: FreshDb = freshPrisma) {
  const where = {
    panitiaSafariDaerahId_periode: {
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      periode: input.periode,
    },
  }
  return db.laporanSafariV.upsert({ where, create: { ...input, createdById }, update: input })
}
