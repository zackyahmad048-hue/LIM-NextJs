// modules/safari/application/get-beranda.ts
// Beranda per peran Safari (PR-a): agregat per blok untuk delegasi dan panitia.
// Semua hitung di server dari repo; "hari ini" selalu hariIniWibUtc().
// Akun yang belum terhubung (tidak punya baris delegasi / panitia) BUKAN error:
// fungsi mengembalikan { terhubung: false } supaya UI menampilkan pesan khusus.
import { labelKategoriDelegasi } from '@/modules/safari/domain/delegasi-safari.schema'
import { JENIS_LAPORAN_SAFARI, type JenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.types'
import { hariIniWibUtc, normalisasiTanggalUtc } from '@/modules/safari/application/jurnal-safari'
import type { DelegasiRepository } from '@/modules/safari/domain/delegasi-safari.repository'
import type { JurnalSafariRepository } from '@/modules/safari/domain/jurnal-safari.repository'
import type { LaporanSafariRepository } from '@/modules/safari/domain/laporan-safari.repository'

export type BerandaActor = {
  userId: string
  role: string
  isPanitiaManager: boolean
}

export interface HariTerakhir {
  tanggal: Date
  sudah: boolean
}

export type BerandaDelegasiProfil =
  | { terhubung: false }
  | {
      terhubung: true
      nama: string
      panitiaLabel: string | null
      kelas: string | null
      bagian: string | null
      statusLabel: string
    }

export type BerandaDelegasiJurnal =
  | { terhubung: false }
  | { terhubung: true; sudahHariIni: boolean; semuaBelum: boolean; tujuhHari: HariTerakhir[] }

export type BerandaPanitiaRingkasan =
  | { terhubung: false }
  | {
      terhubung: true
      delegasiAktif: number
      sudahMengisiHariIni: number
      belumMengisi: { delegasiId: string; namaLengkap: string }[]
    }

export type BerandaPanitiaLaporan =
  | { terhubung: false }
  | { terhubung: true; laporan: { jenis: JenisLaporanSafari; status: 'belum' | 'draf' | 'terkirim' }[] }

const MS_SEHARI = 86_400_000

async function delegasiRingkas(jurnalRepo: JurnalSafariRepository, actor: BerandaActor) {
  const ringkas = await jurnalRepo.findDelegasiByUserId(actor.userId)
  return ringkas && !ringkas.deletedAt ? ringkas : null
}

export async function getBerandaDelegasiProfil(
  jurnalRepo: JurnalSafariRepository,
  delegasiRepo: DelegasiRepository,
  actor: BerandaActor,
): Promise<BerandaDelegasiProfil> {
  const ringkas = await delegasiRingkas(jurnalRepo, actor)
  if (!ringkas) return { terhubung: false }
  const profil = await delegasiRepo.findDelegasiSafariById(ringkas.id)
  if (!profil) return { terhubung: false }

  const panitiaLabel =
    [profil.panitiaKodeIndeks, profil.panitiaNama].filter(Boolean).join(' — ') || profil.panitiaNama || null

  return {
    terhubung: true,
    nama: profil.namaLengkap,
    panitiaLabel,
    kelas: profil.kelas,
    bagian: profil.bagian,
    statusLabel: labelKategoriDelegasi(profil.kategoriDelegasi),
  }
}

export async function getBerandaDelegasiJurnal(
  jurnalRepo: JurnalSafariRepository,
  actor: BerandaActor,
  instant: Date = new Date(),
): Promise<BerandaDelegasiJurnal> {
  const ringkas = await delegasiRingkas(jurnalRepo, actor)
  if (!ringkas) return { terhubung: false }

  const hariIni = hariIniWibUtc(instant)
  const dari = new Date(hariIni.getTime() - 6 * MS_SEHARI)
  const { rows } = await jurnalRepo.list({ dari, sampai: hariIni, delegasiId: ringkas.id, page: 1, limit: 31 })
  const terisi = new Set(rows.map((r) => normalisasiTanggalUtc(r.tanggal).toISOString()))

  const tujuhHari: HariTerakhir[] = Array.from({ length: 7 }, (_, i) => {
    const tanggal = new Date(dari.getTime() + i * MS_SEHARI)
    return { tanggal, sudah: terisi.has(tanggal.toISOString()) }
  })

  return {
    terhubung: true,
    sudahHariIni: terisi.has(hariIni.toISOString()),
    semuaBelum: tujuhHari.every((h) => !h.sudah),
    tujuhHari,
  }
}

async function panitiaIdAktor(jurnalRepo: JurnalSafariRepository, actor: BerandaActor): Promise<string | null> {
  return jurnalRepo.findPanitiaIdByUserId(actor.userId)
}

export async function getBerandaPanitiaRingkasan(
  jurnalRepo: JurnalSafariRepository,
  delegasiRepo: DelegasiRepository,
  actor: BerandaActor,
  instant: Date = new Date(),
): Promise<BerandaPanitiaRingkasan> {
  const panitiaId = await panitiaIdAktor(jurnalRepo, actor)
  if (!panitiaId) return { terhubung: false }

  const hariIni = hariIniWibUtc(instant)
  const [belum, aktif] = await Promise.all([
    jurnalRepo.listBelumMengisi(hariIni, panitiaId),
    delegasiRepo.listDelegasiSafari({ panitiaSafariDaerahId: panitiaId, status: 'aktif', page: 1, limit: 1 }),
  ])

  return {
    terhubung: true,
    delegasiAktif: aktif.total,
    sudahMengisiHariIni: Math.max(0, aktif.total - belum.length),
    belumMengisi: belum.map((b) => ({ delegasiId: b.delegasiId, namaLengkap: b.namaLengkap })),
  }
}

export async function getBerandaPanitiaLaporan(
  jurnalRepo: JurnalSafariRepository,
  laporanRepo: LaporanSafariRepository,
  actor: BerandaActor,
): Promise<BerandaPanitiaLaporan> {
  const panitiaId = await panitiaIdAktor(jurnalRepo, actor)
  if (!panitiaId) return { terhubung: false }

  const laporanList = await Promise.all(
    JENIS_LAPORAN_SAFARI.map((jenis) => laporanRepo.list(jenis, { panitiaSafariDaerahId: panitiaId, page: 1, limit: 1 })),
  )

  return {
    terhubung: true,
    laporan: JENIS_LAPORAN_SAFARI.map((jenis, i) => {
      const baris = laporanList[i]?.rows[0]
      return {
        jenis,
        status: !baris ? ('belum' as const) : baris.status === 'DIKIRIM' ? ('terkirim' as const) : ('draf' as const),
      }
    }),
  }
}

// ── PR-b: wilayah (PW/PC) dan admin/owner ─────────────────────────────────────
// Panitia dalam cakupan aktor sudah disaring pemanggil (listPanitiaSafariDaerah
// memakai visibleUnitIds); fungsi di bawah hanya mengagregatkannya. PAC belum
// masuk sini: konteks tenant/RLS-nya belum mendukung scope wilayah (lihat PR-b).

export interface PanitiaScopeRingkas {
  id: string
  label: string
}

export interface BerandaWilayahData {
  jumlahPanitia: number
  delegasiAktif: number
  jurnalHariIni: number
  persenJurnalHariIni: number
  /** Panitia yang kelima laporannya (I-V) sudah DIKIRIM semua. */
  panitiaLaporanLengkap: number
  perluDibantu: {
    panitiaId: string
    label: string
    belumMengisi: number
    /** Jenis laporan yang masih kurang (kosong = lengkap). */
    laporanKurang: JenisLaporanSafari[]
  }[]
}

export interface BerandaAdminData {
  jumlahPanitia: number
  delegasiAktif: number
  jurnalHariIni: number
  /** Panitia yang kelima laporannya (I-V) sudah DIKIRIM semua. */
  panitiaLaporanLengkap: number
  belumMengisiHariIni: { delegasiId: string; namaLengkap: string }[]
  panitiaBelumLengkap: (PanitiaScopeRingkas & { kurang: JenisLaporanSafari[] })[]
}

function kunciTanggal(d: Date): string {
  return normalisasiTanggalUtc(d).toISOString().slice(0, 10)
}

/**
 * Jenis laporan yang masih kurang per panitia, dari agregat groupBy repo.
 * Satu definisi di semua beranda: panitia SELESAI hanya bila I-V semua DIKIRIM.
 */
async function laporanKurangPerPanitia(
  laporanRepo: LaporanSafariRepository,
): Promise<Map<string, JenisLaporanSafari[]>> {
  const ringkasan = await laporanRepo.ringkasanTerkirimPerPanitia()
  const terkirim = new Map<string, Set<JenisLaporanSafari>>()
  for (const r of ringkasan) {
    if (r.jumlah <= 0) continue
    const set = terkirim.get(r.panitiaSafariDaerahId) ?? new Set<JenisLaporanSafari>()
    set.add(r.jenis)
    terkirim.set(r.panitiaSafariDaerahId, set)
  }
  return new Map(
    [...terkirim.keys()].map((id) => [id, JENIS_LAPORAN_SAFARI.filter((j) => !terkirim.get(id)!.has(j))]),
  )
}

function kurangLaporan(
  kurangMap: Map<string, JenisLaporanSafari[]>,
  panitiaId: string,
): JenisLaporanSafari[] {
  return kurangMap.get(panitiaId) ?? [...JENIS_LAPORAN_SAFARI]
}

export async function getBerandaWilayah(
  jurnalRepo: JurnalSafariRepository,
  laporanRepo: LaporanSafariRepository,
  panitiaScope: PanitiaScopeRingkas[],
  instant: Date = new Date(),
): Promise<BerandaWilayahData> {
  const hariIni = hariIniWibUtc(instant)
  const kunci = kunciTanggal(hariIni)
  const [roster, kurangMap] = await Promise.all([
    jurnalRepo.listRoster({ dari: hariIni, sampai: hariIni }),
    laporanKurangPerPanitia(laporanRepo),
  ])

  const delegasiAktif = roster.length
  const jurnalHariIni = roster.filter((r) => r.jurnal[kunci]).length

  const perPanitia = new Map<string, number>()
  for (const r of roster) {
    if (!r.panitiaSafariDaerahId || r.jurnal[kunci]) continue
    perPanitia.set(r.panitiaSafariDaerahId, (perPanitia.get(r.panitiaSafariDaerahId) ?? 0) + 1)
  }

  const perluDibantu = panitiaScope
    .map((p) => ({
      panitiaId: p.id,
      label: p.label,
      belumMengisi: perPanitia.get(p.id) ?? 0,
      laporanKurang: kurangLaporan(kurangMap, p.id),
    }))
    .filter((p) => p.belumMengisi > 0 || p.laporanKurang.length > 0)
    .sort((a, b) => b.belumMengisi - a.belumMengisi)
    .slice(0, 5)

  return {
    jumlahPanitia: panitiaScope.length,
    delegasiAktif,
    jurnalHariIni,
    persenJurnalHariIni: delegasiAktif === 0 ? 0 : Math.round((jurnalHariIni / delegasiAktif) * 100),
    panitiaLaporanLengkap: panitiaScope.filter((p) => kurangLaporan(kurangMap, p.id).length === 0).length,
    perluDibantu,
  }
}

export async function getBerandaAdminSafari(
  jurnalRepo: JurnalSafariRepository,
  delegasiRepo: DelegasiRepository,
  laporanRepo: LaporanSafariRepository,
  panitiaScope: PanitiaScopeRingkas[],
  instant: Date = new Date(),
): Promise<BerandaAdminData> {
  const hariIni = hariIniWibUtc(instant)
  const [aktif, jurnal, belum, kurangMap] = await Promise.all([
    delegasiRepo.listDelegasiSafari({ status: 'aktif', page: 1, limit: 1 }),
    jurnalRepo.list({ dari: hariIni, sampai: hariIni, page: 1, limit: 1 }),
    jurnalRepo.listBelumMengisi(hariIni),
    laporanKurangPerPanitia(laporanRepo),
  ])

  const panitiaBelumLengkap = panitiaScope
    .map((p) => ({ ...p, kurang: kurangLaporan(kurangMap, p.id) }))
    .filter((p) => p.kurang.length > 0)

  return {
    jumlahPanitia: panitiaScope.length,
    delegasiAktif: aktif.total,
    jurnalHariIni: jurnal.total,
    panitiaLaporanLengkap: panitiaScope.length - panitiaBelumLengkap.length,
    belumMengisiHariIni: belum.map((b) => ({ delegasiId: b.delegasiId, namaLengkap: b.namaLengkap })),
    panitiaBelumLengkap,
  }
}
