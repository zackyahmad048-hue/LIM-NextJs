// Application layer: orkestrasi CRUD jurnal harian ke DB dev fresh-start.
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { FreshDb } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { JurnalInput, DelegasiBaruInput } from '@/modules/fresh-start/domain/jurnal.schema'

export type PilihanJurnal = {
  id: string
  tanggal: Date
  kultumDilaksanakan: boolean
  kultumIsi: string | null
  kultumJumlahJamaah: number | null
  kultumCatatan: string | null
  muasyarohDilaksanakan: boolean
  muasyarohCatatan: string | null
  imamSubuh: boolean
  imamDzuhur: boolean
  imamAshar: boolean
  imamMaghrib: boolean
  imamIsya: boolean
  imamTarawihDilaksanakan: boolean
  mengajarTpqDilaksanakan: boolean
  jumlahSantriTpq: number | null
  pelajaranTpq: string | null
  ngajiKupingDilaksanakan: boolean
  ngajiKupingMateri: string | null
  kuliahSubuhDilaksanakan: boolean
  kulsubIsi: string | null
  kulsubJumlahJamaah: number | null
  kulsubCatatan: string | null
  ziarahMakamDilaksanakan: boolean
  ziarahCatatan: string | null
  baktiSosialDilaksanakan: boolean
  baktiSosialCatatan: string | null
  kegiatanPositifLain: string | null
  adaKendala: boolean
  kendalaCatatan: string | null
  catatanUmum: string | null
  delegasiId: string
}

export type PilihanDelegasi = {
  id: string
  namaDelegasi: string
  panitiaSafariDaerahId: string
  panitiaSafariDaerah: { kodeIndeks: string; nama: string }
  asalDaerah: string | null
  jenisPondok: 'INDUK' | 'UNIT' | null
  himpunanPelajar: string | null
  unitPondok: string | null
  kamar: string | null
  titikDakwah: string
  titikMukim: string
  dusun: string | null
  rtRw: string | null
  desa: string | null
  kecamatan: string | null
  kabupatenKota: string | null
  namaMediator: string
  createdAt: Date
}

export async function listDelegasi(db: FreshDb = freshPrisma) {
  return db.delegasiSafariRamadan.findMany({
    select: {
      id: true, namaDelegasi: true, panitiaSafariDaerahId: true, asalDaerah: true,
      jenisPondok: true, himpunanPelajar: true, unitPondok: true, kamar: true,
      titikDakwah: true, titikMukim: true, dusun: true, rtRw: true, desa: true,
      kecamatan: true, kabupatenKota: true, namaMediator: true, createdAt: true,
      panitiaSafariDaerah: { select: { kodeIndeks: true, nama: true } },
    } as const,
    orderBy: { namaDelegasi: 'asc' as const },
  })
}

export async function findJurnalById(id: string, db: FreshDb = freshPrisma) {
  return db.jurnalHarianSafariRamadan.findUnique({
    where: { id },
    select: {
      id: true,
      tanggal: true,
      kultumDilaksanakan: true,
      kultumIsi: true,
      kultumJumlahJamaah: true,
      kultumCatatan: true,
      muasyarohDilaksanakan: true,
      muasyarohCatatan: true,
      imamSubuh: true,
      imamDzuhur: true,
      imamAshar: true,
      imamMaghrib: true,
      imamIsya: true,
      imamTarawihDilaksanakan: true,
      mengajarTpqDilaksanakan: true,
      jumlahSantriTpq: true,
      pelajaranTpq: true,
      ngajiKupingDilaksanakan: true,
      ngajiKupingMateri: true,
      kuliahSubuhDilaksanakan: true,
      kulsubIsi: true,
      kulsubJumlahJamaah: true,
      kulsubCatatan: true,
      ziarahMakamDilaksanakan: true,
      ziarahCatatan: true,
      baktiSosialDilaksanakan: true,
      baktiSosialCatatan: true,
      kegiatanPositifLain: true,
      adaKendala: true,
      kendalaCatatan: true,
      catatanUmum: true,
      delegasiId: true,
    } as const,
  })
}

export async function listJurnalHarian(tanggal: Date, db: FreshDb = freshPrisma) {
  return db.jurnalHarianSafariRamadan.findMany({
    where: { tanggal: { gte: tanggal, lt: new Date(tanggal.getTime() + 86400000) } },
    select: {
      id: true,
      tanggal: true,
      kultumDilaksanakan: true,
      kultumIsi: true,
      kultumJumlahJamaah: true,
      kultumCatatan: true,
      muasyarohDilaksanakan: true,
      muasyarohCatatan: true,
      imamSubuh: true,
      imamDzuhur: true,
      imamAshar: true,
      imamMaghrib: true,
      imamIsya: true,
      imamTarawihDilaksanakan: true,
      mengajarTpqDilaksanakan: true,
      jumlahSantriTpq: true,
      pelajaranTpq: true,
      ngajiKupingDilaksanakan: true,
      ngajiKupingMateri: true,
      kuliahSubuhDilaksanakan: true,
      kulsubIsi: true,
      kulsubJumlahJamaah: true,
      kulsubCatatan: true,
      ziarahMakamDilaksanakan: true,
      ziarahCatatan: true,
      baktiSosialDilaksanakan: true,
      baktiSosialCatatan: true,
      kegiatanPositifLain: true,
      adaKendala: true,
      kendalaCatatan: true,
      catatanUmum: true,
      delegasiId: true,
    } as const,
  })
}

export async function upsertJurnal(input: JurnalInput, db: FreshDb = freshPrisma): Promise<void> {
  const jurnal = {
    delegasiId: input.delegasiId,
    tanggal: input.tanggal,
    kultumDilaksanakan: input.kultum.dilaksanakan,
    kultumIsi: input.kultum.isi,
    kultumJumlahJamaah: input.kultum.jumlahJamaah,
    kultumCatatan: input.kultum.catatan,
    muasyarohDilaksanakan: input.muasyaroh.dilaksanakan,
    muasyarohCatatan: input.muasyaroh.catatan,
    imamSubuh: input.imam.subuh,
    imamDzuhur: input.imam.dzuhur,
    imamAshar: input.imam.ashar,
    imamMaghrib: input.imam.maghrib,
    imamIsya: input.imam.isya,
    imamTarawihDilaksanakan: input.tarawih.dilaksanakan,
    mengajarTpqDilaksanakan: input.tpq.dilaksanakan,
    jumlahSantriTpq: input.tpq.jumlahSantri,
    pelajaranTpq: input.tpq.pelajaran,

    ngajiKupingDilaksanakan: input.ngajiKuping.dilaksanakan,
    ngajiKupingMateri: input.ngajiKuping.materi,
    kuliahSubuhDilaksanakan: input.kuliahSubuh.dilaksanakan,
    kulsubIsi: input.kuliahSubuh.isi,
    kulsubJumlahJamaah: input.kuliahSubuh.jumlahJamaah,
    kulsubCatatan: input.kuliahSubuh.catatan,
    ziarahMakamDilaksanakan: input.ziarah.dilaksanakan,
    ziarahCatatan: input.ziarah.catatan,
    baktiSosialDilaksanakan: input.bakti.dilaksanakan,
    baktiSosialCatatan: input.bakti.catatan,
    kegiatanPositifLain: input.kegiatanPositifLain,
    adaKendala: input.kendala.ada,
    kendalaCatatan: input.kendala.catatan,
    catatanUmum: input.catatanUmum,
  }

  const where = {
    delegasiId_tanggal: {
      delegasiId: input.delegasiId,
      tanggal: input.tanggal,
    },
  }

  await db.jurnalHarianSafariRamadan.upsert({
    where,
    create: jurnal,
    update: jurnal,
  })
}

// Ringkasan kartu dashboard Safari Ramadan: delegasi, titik dakwah unik,
// kepanitiaan (master Panitia Safari Daerah), dan jurnal yang telah masuk.
export async function getRingkasanSafari(db: FreshDb = freshPrisma) {
  const [jumlahDelegasi, titikDakwahRows, kepanitiaan, jurnalMasuk] = await Promise.all([
    db.delegasiSafariRamadan.count(),
    db.delegasiSafariRamadan.findMany({ select: { titikDakwah: true }, distinct: ['titikDakwah'] }),
    db.panitiaSafariDaerah.count(),
    db.jurnalHarianSafariRamadan.count(),
  ])
  return {
    delegasi: jumlahDelegasi,
    titikDakwah: titikDakwahRows.length,
    kepanitiaan,
    jurnalMasuk,
  }
}

export interface KepanitiaanRingkasan {
  id: string
  kodeIndeks: string
  nama: string
  jumlahDelegasi: number
  jurnalMasuk: number
  laporanMasuk: number
  belumMengisiLaporan: boolean
}

function jumlahDariGroupBy(row: { _count: unknown }): number {
  const c = row._count as number | { _all?: number }
  return typeof c === 'number' ? c : (c?._all ?? 0)
}

// Agregat per kepanitiaan untuk tabel dashboard Owner: delegasi, jurnal, laporan.
export async function listKepanitiaanRingkasan(db: FreshDb = freshPrisma): Promise<KepanitiaanRingkasan[]> {
  const [panitiaList, delegasiRows, jurnalRows, lap1, lap2, lap3, lap4, lap5] = await Promise.all([
    db.panitiaSafariDaerah.findMany({
      select: { id: true, kodeIndeks: true, nama: true },
      orderBy: { kodeIndeks: 'asc' },
    }),
    db.delegasiSafariRamadan.findMany({ select: { id: true, panitiaSafariDaerahId: true } }),
    db.jurnalHarianSafariRamadan.findMany({ select: { delegasiId: true } }),
    db.laporanSafariI.groupBy({ by: ['panitiaSafariDaerahId'], _count: { _all: true } }),
    db.laporanSafariII.groupBy({ by: ['panitiaSafariDaerahId'], _count: { _all: true } }),
    db.laporanSafariIII.groupBy({ by: ['panitiaSafariDaerahId'], _count: { _all: true } }),
    db.laporanSafariIV.groupBy({ by: ['panitiaSafariDaerahId'], _count: { _all: true } }),
    db.laporanSafariV.groupBy({ by: ['panitiaSafariDaerahId'], _count: { _all: true } }),
  ])

  const delegasiPerPanitia = new Map<string, number>()
  const panitiaDariDelegasi = new Map<string, string>()
  for (const d of delegasiRows) {
    delegasiPerPanitia.set(d.panitiaSafariDaerahId, (delegasiPerPanitia.get(d.panitiaSafariDaerahId) ?? 0) + 1)
    panitiaDariDelegasi.set(d.id, d.panitiaSafariDaerahId)
  }

  const jurnalPerPanitia = new Map<string, number>()
  for (const j of jurnalRows) {
    const pid = panitiaDariDelegasi.get(j.delegasiId)
    if (pid) jurnalPerPanitia.set(pid, (jurnalPerPanitia.get(pid) ?? 0) + 1)
  }

  const laporanPerPanitia = new Map<string, number>()
  for (const grup of [lap1, lap2, lap3, lap4, lap5]) {
    for (const g of grup) {
      laporanPerPanitia.set(g.panitiaSafariDaerahId, (laporanPerPanitia.get(g.panitiaSafariDaerahId) ?? 0) + jumlahDariGroupBy(g))
    }
  }

  return panitiaList.map((p) => {
    const laporanMasuk = laporanPerPanitia.get(p.id) ?? 0
    return {
      id: p.id,
      kodeIndeks: p.kodeIndeks,
      nama: p.nama,
      jumlahDelegasi: delegasiPerPanitia.get(p.id) ?? 0,
      jurnalMasuk: jurnalPerPanitia.get(p.id) ?? 0,
      laporanMasuk,
      belumMengisiLaporan: laporanMasuk === 0,
    }
  })
}

// ID delegasi yang sudah mengisi jurnal pada tanggal tertentu (untuk warna status).
export async function listDelegasiYangSudahJurnal(tanggal: Date, db: FreshDb = freshPrisma): Promise<string[]> {
  const awal = new Date(tanggal); awal.setHours(0, 0, 0, 0)
  const akhir = new Date(tanggal); akhir.setHours(23, 59, 59, 999)
  const rows = await db.jurnalHarianSafariRamadan.findMany({
    where: { tanggal: { gte: awal, lte: akhir } },
    select: { delegasiId: true },
    distinct: ['delegasiId'],
  })
  return rows.map((r) => r.delegasiId)
}

export async function createDelegasi(input: DelegasiBaruInput, db: FreshDb = freshPrisma) {
  return db.delegasiSafariRamadan.create({ data: input })
}

export async function findDelegasiById(id: string, db: FreshDb = freshPrisma) {
  return db.delegasiSafariRamadan.findUnique({
    where: { id },
    select: { id: true, panitiaSafariDaerahId: true },
  })
}

// Helper untuk mengambil delegasi by id (untuk ditampilkan di tabel jurnal)
export async function getDelegasiById(id: string, db: FreshDb = freshPrisma) {
  return db.delegasiSafariRamadan.findUnique({
    where: { id },
    select: { id: true, namaDelegasi: true, titikDakwah: true, titikMukim: true } as const,
  })
}