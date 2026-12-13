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

// Kompatibilitas: 100 baris terbaru (pemakai lama). Halaman daftar kini memakai berpaginasi.
export async function listLaporan(nomor: NomorLaporan, db: FreshDb = freshPrisma): Promise<LaporanRow[]> {
  return (await listLaporanBerpaginasi(nomor, { halaman: 1, ukuran: 100 }, db)).rows
}

export interface PaginasiLaporanParams {
  halaman?: number
  ukuran?: number
  cari?: string
  status?: string
  urut?: string
  arah?: 'asc' | 'desc'
}

const STATUS_VALID = new Set(['DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK'])

// Pagination/filter/sort dilakukan DB: cari menjangkau periode, panitia,
// dan semua butir teks (angka dicocokkan persis). Menggantikan take:100 diam-diam.
export async function listLaporanBerpaginasi(
  nomor: NomorLaporan,
  params: PaginasiLaporanParams = {},
  db: FreshDb = freshPrisma,
): Promise<{ rows: LaporanRow[]; total: number; halaman: number; ukuran: number }> {
  const fields = LAPORAN_FIELDS[nomor]
  const ukuran = Math.min(100, Math.max(1, Math.floor(params.ukuran ?? 20) || 20))
  const halaman = Math.max(1, Math.floor(params.halaman ?? 1) || 1)
  const arah = params.arah === 'asc' ? 'asc' : 'desc'

  const kolomUrutValid = new Set(['periode', 'status', 'updatedAt', 'panitia', ...fields.map((f) => f.name)])
  const urut = params.urut && kolomUrutValid.has(params.urut) ? params.urut : 'updatedAt'
  const orderBy = urut === 'panitia' ? [{ panitiaSafariDaerah: { nama: arah } }] : [{ [urut]: arah }]

  const where: Record<string, unknown> = {}
  if (params.status && STATUS_VALID.has(params.status)) where.status = params.status
  const cari = params.cari?.trim()
  if (cari) {
    const ors: Record<string, unknown>[] = [
      { periode: { contains: cari, mode: 'insensitive' } },
      {
        panitiaSafariDaerah: {
          OR: [
            { nama: { contains: cari, mode: 'insensitive' } },
            { kodeIndeks: { contains: cari, mode: 'insensitive' } },
          ],
        },
      },
    ]
    for (const f of fields) {
      if (f.kind === 'number') {
        if (/^\d+$/.test(cari)) ors.push({ [f.name]: Number(cari) })
      } else {
        ors.push({ [f.name]: { contains: cari, mode: 'insensitive' } })
      }
    }
    where.OR = ors
  }

  const select = {
    id: true,
    periode: true,
    status: true,
    panitiaSafariDaerah: { select: { id: true, kodeIndeks: true, nama: true } },
    ...Object.fromEntries(fields.map((f) => [f.name, true])),
  }

  const model = {
    1: db.laporanSafariI,
    2: db.laporanSafariII,
    3: db.laporanSafariIII,
    4: db.laporanSafariIV,
    5: db.laporanSafariV,
  }[nomor] as unknown as {
    findMany: (args: { where: Record<string, unknown>; select: typeof select; orderBy: Record<string, unknown>[]; skip: number; take: number }) => Promise<Array<Record<string, unknown>>>
    count: (args: { where: Record<string, unknown> }) => Promise<number>
  }

  const [rowsRaw, total] = await Promise.all([
    model.findMany({ where, select, orderBy, skip: (halaman - 1) * ukuran, take: ukuran }),
    model.count({ where }),
  ])

  const rows: LaporanRow[] = rowsRaw.map((row) => ({
    id: row.id as string,
    periode: row.periode as string,
    status: row.status as LaporanRow['status'],
    panitiaSafariDaerah: row.panitiaSafariDaerah as LaporanRow['panitiaSafariDaerah'],
    nilai: pilihNilai(row, fields),
  }))

  return { rows, total, halaman, ukuran }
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

export interface LaporanRingkasanItem {
  id: string
  nomor: NomorLaporan
  periode: string
  status: LaporanRow['status']
  panitiaSafariDaerahId: string
  updatedAt: string
  nilai: Record<string, string | number | null>
}

// Semua laporan I–V (untuk dialog per kepanitiaan), terbaru dulu.
export async function listSemuaLaporan(db: FreshDb = freshPrisma): Promise<LaporanRingkasanItem[]> {
  const selectUntuk = (n: NomorLaporan) => ({
    id: true, periode: true, status: true, panitiaSafariDaerahId: true, updatedAt: true,
    ...Object.fromEntries(LAPORAN_FIELDS[n].map((f) => [f.name, true])),
  })
  const orderBy = [{ updatedAt: 'desc' as const }]

  const [r1, r2, r3, r4, r5] = await Promise.all([
    db.laporanSafariI.findMany({ select: selectUntuk(1), orderBy }),
    db.laporanSafariII.findMany({ select: selectUntuk(2), orderBy }),
    db.laporanSafariIII.findMany({ select: selectUntuk(3), orderBy }),
    db.laporanSafariIV.findMany({ select: selectUntuk(4), orderBy }),
    db.laporanSafariV.findMany({ select: selectUntuk(5), orderBy }),
  ])

  const petakan = (rows: Array<Record<string, unknown>>, nomor: NomorLaporan): LaporanRingkasanItem[] =>
    rows.map((r) => ({
      id: r.id as string,
      nomor,
      periode: r.periode as string,
      status: r.status as LaporanRingkasanItem['status'],
      panitiaSafariDaerahId: r.panitiaSafariDaerahId as string,
      updatedAt: (r.updatedAt as Date).toISOString(),
      nilai: pilihNilai(r, LAPORAN_FIELDS[nomor]),
    }))

  return [
    ...petakan(r1, 1), ...petakan(r2, 2), ...petakan(r3, 3), ...petakan(r4, 4), ...petakan(r5, 5),
  ].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

// Laporan milik satu kepanitiaan untuk dialog (terbaru dulu).
export async function listLaporanPerPanitia(
  panitiaSafariDaerahId: string,
  db: FreshDb = freshPrisma,
): Promise<LaporanRingkasanItem[]> {
  const selectUntuk = (nomor: NomorLaporan) => ({
    id: true, periode: true, status: true, panitiaSafariDaerahId: true, updatedAt: true,
    ...Object.fromEntries(LAPORAN_FIELDS[nomor].map((f) => [f.name, true])),
  })
  const orderBy = [{ updatedAt: 'desc' as const }]
  const where = { panitiaSafariDaerahId }

  const [r1, r2, r3, r4, r5] = await Promise.all([
    db.laporanSafariI.findMany({ where, select: selectUntuk(1), orderBy }),
    db.laporanSafariII.findMany({ where, select: selectUntuk(2), orderBy }),
    db.laporanSafariIII.findMany({ where, select: selectUntuk(3), orderBy }),
    db.laporanSafariIV.findMany({ where, select: selectUntuk(4), orderBy }),
    db.laporanSafariV.findMany({ where, select: selectUntuk(5), orderBy }),
  ])

  const petakan = (rows: Array<Record<string, unknown>>, nomor: NomorLaporan): LaporanRingkasanItem[] =>
    rows.map((r) => ({
      id: r.id as string,
      nomor,
      periode: r.periode as string,
      status: r.status as LaporanRingkasanItem['status'],
      panitiaSafariDaerahId: r.panitiaSafariDaerahId as string,
      updatedAt: (r.updatedAt as Date).toISOString(),
      nilai: pilihNilai(r, LAPORAN_FIELDS[nomor]),
    }))

  return [
    ...petakan(r1, 1), ...petakan(r2, 2), ...petakan(r3, 3), ...petakan(r4, 4), ...petakan(r5, 5),
  ].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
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
