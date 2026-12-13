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

export interface JurnalRingkasanItem {
  id: string
  delegasiId: string
  tanggal: string
  ringkasan: string
  rincian: Array<{ label: string; isi: string }>
}

// Semua jurnal (terbaru dulu) diringkas satu baris per entri untuk dialog.
// tanggal dikembalikan sebagai string ISO agar serializable ke client.
async function queryJurnalRingkasan(
  db: FreshDb,
  delegasiId?: string,
  take?: number,
): Promise<JurnalRingkasanItem[]> {
  const rows = await db.jurnalHarianSafariRamadan.findMany({
    ...(delegasiId ? { where: { delegasiId } } : {}),
    ...(take ? { take } : {}),
    select: {
      id: true, delegasiId: true, tanggal: true,
      kultumDilaksanakan: true, kultumIsi: true, kultumJumlahJamaah: true, muasyarohDilaksanakan: true, muasyarohCatatan: true,
      imamSubuh: true, imamDzuhur: true, imamAshar: true, imamMaghrib: true, imamIsya: true,
      imamTarawihDilaksanakan: true, mengajarTpqDilaksanakan: true, pelajaranTpq: true, jumlahSantriTpq: true,
      ngajiKupingDilaksanakan: true, ngajiKupingMateri: true, kuliahSubuhDilaksanakan: true, kulsubIsi: true,
      ziarahMakamDilaksanakan: true, ziarahCatatan: true, baktiSosialDilaksanakan: true, baktiSosialCatatan: true,
      kegiatanPositifLain: true, adaKendala: true, kendalaCatatan: true, catatanUmum: true,
    },
    orderBy: { tanggal: 'desc' },
  })

  return rows.map((r) => {
    const imam = [
      ['Shubuh', r.imamSubuh], ['Dzuhur', r.imamDzuhur], ['Ashar', r.imamAshar],
      ['Maghrib', r.imamMaghrib], ['Isya', r.imamIsya],
    ].filter(([, v]) => v).map(([label]) => label)
    const parts: string[] = []
    if (r.kultumDilaksanakan) parts.push('Kultum')
    if (r.muasyarohDilaksanakan) parts.push('Muasyaroh')
    if (imam.length > 0) parts.push(`Imam ${imam.join(', ')}`)
    if (r.imamTarawihDilaksanakan) parts.push('Tarawih')
    if (r.mengajarTpqDilaksanakan) parts.push('TPQ')
    if (r.ngajiKupingDilaksanakan) parts.push('Ngaji Kuping')
    if (r.kuliahSubuhDilaksanakan) parts.push('Kuliah Shubuh')
    if (r.ziarahMakamDilaksanakan) parts.push('Ziarah')
    if (r.baktiSosialDilaksanakan) parts.push('Bakti Sosial')
    if (r.kegiatanPositifLain) parts.push(`Positif: ${r.kegiatanPositifLain}`)
    if (r.adaKendala) parts.push(`Kendala: ${r.kendalaCatatan ?? '-'}`)

    const rincian: JurnalRingkasanItem['rincian'] = []
    if (r.kultumDilaksanakan) {
      const isi = [r.kultumIsi, r.kultumJumlahJamaah ? `${r.kultumJumlahJamaah} jamaah` : null].filter(Boolean).join(' · ')
      rincian.push({ label: 'Kultum', isi: isi || '-' })
    }
    if (r.muasyarohDilaksanakan) rincian.push({ label: 'Muasyaroh', isi: r.muasyarohCatatan || '-' })
    if (imam.length > 0) rincian.push({ label: 'Imam', isi: imam.join(', ') })
    if (r.imamTarawihDilaksanakan) rincian.push({ label: 'Imam Tarawih', isi: 'Dilaksanakan' })
    if (r.mengajarTpqDilaksanakan) {
      const isi = [r.pelajaranTpq, r.jumlahSantriTpq ? `${r.jumlahSantriTpq} santri` : null].filter(Boolean).join(' · ')
      rincian.push({ label: 'Mengajar TPQ', isi: isi || '-' })
    }
    if (r.ngajiKupingDilaksanakan) rincian.push({ label: 'Ngaji Kuping', isi: r.ngajiKupingMateri || '-' })
    if (r.kuliahSubuhDilaksanakan) rincian.push({ label: 'Kuliah Shubuh', isi: r.kulsubIsi || '-' })
    if (r.ziarahMakamDilaksanakan) rincian.push({ label: 'Ziarah Makam', isi: r.ziarahCatatan || '-' })
    if (r.baktiSosialDilaksanakan) rincian.push({ label: 'Bakti Sosial', isi: r.baktiSosialCatatan || '-' })
    if (r.kegiatanPositifLain) rincian.push({ label: 'Kegiatan Positif Lain', isi: r.kegiatanPositifLain })
    if (r.adaKendala) rincian.push({ label: 'Kendala', isi: r.kendalaCatatan || '-' })
    if (r.catatanUmum) rincian.push({ label: 'Catatan', isi: r.catatanUmum })

    return {
      id: r.id,
      delegasiId: r.delegasiId,
      tanggal: r.tanggal.toISOString(),
      ringkasan: parts.length > 0 ? parts.join(' · ') : 'Belum ada kegiatan tercatat',
      rincian,
    }
  })
}

export async function listSemuaJurnal(db: FreshDb = freshPrisma): Promise<JurnalRingkasanItem[]> {
  return queryJurnalRingkasan(db)
}

// Jurnal satu delegasi untuk dialog (default 30 entri terbaru).
export async function listJurnalDelegasi(
  delegasiId: string,
  db: FreshDb = freshPrisma,
  take = 30,
): Promise<JurnalRingkasanItem[]> {
  return queryJurnalRingkasan(db, delegasiId, take)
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