// modules/safari/application/get-beranda.ts
// Beranda per peran Safari (PR-a): agregat untuk delegasi dan panitia.
// Semua hitung di server dari repo; "hari ini" selalu hariIniWibUtc().
import { ApiError } from '@/lib/api/errors'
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

export interface BerandaDelegasi {
  nama: string
  panitiaLabel: string | null
  kelas: string | null
  bagian: string | null
  statusLabel: string
  sudahHariIni: boolean
  tujuhHari: HariTerakhir[]
}

export interface BerandaPanitia {
  delegasiAktif: number
  sudahMengisiHariIni: number
  belumMengisi: { delegasiId: string; namaLengkap: string }[]
  laporan: { jenis: JenisLaporanSafari; status: 'belum' | 'draf' | 'terkirim' }[]
}

const MS_SEHARI = 86_400_000

export async function getBerandaDelegasi(
  jurnalRepo: JurnalSafariRepository,
  delegasiRepo: DelegasiRepository,
  actor: BerandaActor,
  instant: Date = new Date(),
): Promise<BerandaDelegasi> {
  const ringkas = await jurnalRepo.findDelegasiByUserId(actor.userId)
  if (!ringkas || ringkas.deletedAt) {
    throw new ApiError('NOT_FOUND', 'Data delegasi tidak ditemukan', 404)
  }
  const profil = await delegasiRepo.findDelegasiSafariById(ringkas.id)
  if (!profil) {
    throw new ApiError('NOT_FOUND', 'Data delegasi tidak ditemukan', 404)
  }

  const hariIni = hariIniWibUtc(instant)
  const dari = new Date(hariIni.getTime() - 6 * MS_SEHARI)
  const { rows } = await jurnalRepo.list({ dari, sampai: hariIni, delegasiId: ringkas.id, page: 1, limit: 31 })
  const terisi = new Set(rows.map((r) => normalisasiTanggalUtc(r.tanggal).toISOString()))

  const tujuhHari: HariTerakhir[] = Array.from({ length: 7 }, (_, i) => {
    const tanggal = new Date(dari.getTime() + i * MS_SEHARI)
    return { tanggal, sudah: terisi.has(tanggal.toISOString()) }
  })

  const panitiaLabel =
    [profil.panitiaKodeIndeks, profil.panitiaNama].filter(Boolean).join(' — ') || profil.panitiaNama || null

  return {
    nama: profil.namaLengkap,
    panitiaLabel,
    kelas: profil.kelas,
    bagian: profil.bagian,
    statusLabel: labelKategoriDelegasi(profil.kategoriDelegasi),
    sudahHariIni: terisi.has(hariIni.toISOString()),
    tujuhHari,
  }
}

export async function getBerandaPanitia(
  jurnalRepo: JurnalSafariRepository,
  delegasiRepo: DelegasiRepository,
  laporanRepo: LaporanSafariRepository,
  actor: BerandaActor,
  instant: Date = new Date(),
): Promise<BerandaPanitia> {
  const panitiaId = await jurnalRepo.findPanitiaIdByUserId(actor.userId)
  if (!panitiaId) {
    throw new ApiError('NOT_FOUND', 'Panitia Safari Daerah tidak ditemukan', 404)
  }

  const hariIni = hariIniWibUtc(instant)
  const [belum, aktif, ...laporanList] = await Promise.all([
    jurnalRepo.listBelumMengisi(hariIni, panitiaId),
    delegasiRepo.listDelegasiSafari({ panitiaSafariDaerahId: panitiaId, status: 'aktif', page: 1, limit: 1 }),
    ...JENIS_LAPORAN_SAFARI.map((jenis) =>
      laporanRepo.list(jenis, { panitiaSafariDaerahId: panitiaId, page: 1, limit: 1 }),
    ),
  ])

  return {
    delegasiAktif: aktif.total,
    sudahMengisiHariIni: Math.max(0, aktif.total - belum.length),
    belumMengisi: belum.map((b) => ({ delegasiId: b.delegasiId, namaLengkap: b.namaLengkap })),
    laporan: JENIS_LAPORAN_SAFARI.map((jenis, i) => {
      const baris = laporanList[i]?.rows[0]
      return {
        jenis,
        status: !baris ? ('belum' as const) : baris.status === 'DIKIRIM' ? ('terkirim' as const) : ('draf' as const),
      }
    }),
  }
}
