// Application layer: orkestrasi tulis/baca laporan ke DB dev fresh-start.
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { FreshDb } from '@/modules/fresh-start/infrastructure/fresh-actor'
import { LAPORAN_FIELDS, type LaporanInput, type NomorLaporan, type LaporanDetail } from '@/modules/fresh-start/domain/laporan.schema'

const pilihanPanitia = {
  select: { id: true, kodeIndeks: true, nama: true },
  orderBy: { kodeIndeks: 'asc' as const },
}

export async function listPanitiaSafari(db: FreshDb = freshPrisma) {
  return db.panitiaSafariDaerah.findMany(pilihanPanitia)
}

export interface LaporanRow {
  id: string
  periode: string
  status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'
  panitiaSafariDaerah: { id: string; kodeIndeks: string; nama: string }
  nilai: Record<string, string | number | null>
}

function pilihNilai(
  row: Record<string, unknown>,
  fields: readonly { name: string }[],
): Record<string, string | number | null> {
  return Object.fromEntries(
    fields.map((f) => {
      const v = row[f.name]
      return [f.name, typeof v === 'string' || typeof v === 'number' ? v : null]
    }),
  )
}

export async function listLaporan(nomor: NomorLaporan, db: FreshDb = freshPrisma): Promise<LaporanRow[]> {
  const fields = LAPORAN_FIELDS[nomor]
  const select = {
    id: true,
    periode: true,
    status: true,
    panitiaSafariDaerah: { select: { id: true, kodeIndeks: true, nama: true } },
    ...Object.fromEntries(fields.map((f) => [f.name, true])),
  }

  const LAPORAN_MODELS = {
    1: db.laporanSafariI,
    2: db.laporanSafariII,
    3: db.laporanSafariIII,
    4: db.laporanSafariIV,
    5: db.laporanSafariV,
  }

  const rows = await (LAPORAN_MODELS[nomor] as unknown as {
    findMany: (args: { select: typeof select; orderBy: { updatedAt: 'desc' }[]; take: number }) => Promise<Record<string, unknown>[]>
  }).findMany({
    select,
    orderBy: [{ updatedAt: 'desc' }],
    take: 100,
  })

  return rows.map((row) => ({
    id: row.id as string,
    periode: row.periode as string,
    status: row.status as LaporanRow['status'],
    panitiaSafariDaerah: row.panitiaSafariDaerah as LaporanRow['panitiaSafariDaerah'],
    nilai: pilihNilai(row, fields),
  }))
}

export async function findLaporan(
  nomor: NomorLaporan,
  periode: string,
  panitiaSafariDaerahId?: string,
  db: FreshDb = freshPrisma,
): Promise<LaporanDetail | null> {
  const fields = LAPORAN_FIELDS[nomor]
  const select = {
    id: true,
    periode: true,
    status: true,
    updatedAt: true,
    panitiaSafariDaerah: { select: { id: true, kodeIndeks: true, nama: true } },
    ...Object.fromEntries(fields.map((f) => [f.name, true])),
  }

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
    }) => Promise<Array<Record<string, unknown> & { panitiaSafariDaerah: LaporanDetail['panitiaSafariDaerah'] }>>
  }).findMany({
    // Kunci unik laporan adalah (panitia, periode); periode saja ambigu antar-panitia.
    where: { periode, ...(panitiaSafariDaerahId ? { panitiaSafariDaerahId } : {}) },
    select: select,
    orderBy: [{ updatedAt: 'desc' }],
    take: 1,
  })

  const row = result[0]
  if (!row) return null
  return {
    id: row.id as string,
    periode: row.periode as string,
    status: row.status as LaporanDetail['status'],
    panitiaSafariDaerah: row.panitiaSafariDaerah,
    updatedAt: row.updatedAt as Date,
    nilai: pilihNilai(row, fields),
  }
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
