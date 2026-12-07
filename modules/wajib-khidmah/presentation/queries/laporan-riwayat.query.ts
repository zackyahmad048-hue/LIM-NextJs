// modules/wajib-khidmah/presentation/queries/laporan-riwayat.query.ts
import {
  rekapPerTahun as rekapPerTahunApp,
  rekapWilayah as rekapWilayahApp,
  kualitasData as kualitasDataApp,
  polaPengajuan as polaPengajuanApp,
  topLembaga as topLembagaApp,
  daftarGbPerTahun as daftarGbPerTahunApp,
  daftarKasus as daftarKasusApp,
  cariLembaga as cariLembagaApp,
  detailLembaga as detailLembagaApp,
} from '@/modules/wajib-khidmah/application/queries/laporan-riwayat.query'

export {
  rekapPerTahun,
  rekapWilayah,
  kualitasData,
  polaPengajuan,
  topLembaga,
  daftarGbPerTahun,
  daftarKasus,
  cariLembaga,
  detailLembaga,
}

// Re-export with presentation-layer signatures
export function rekapPerTahun() {
  return rekapPerTahunApp()
}

export function rekapWilayah(opts?: { provinsi?: string; kabupaten?: string; tahun?: string }) {
  return rekapWilayahApp(opts)
}

export function kualitasData() {
  return kualitasDataApp()
}

export function polaPengajuan() {
  return polaPengajuanApp()
}

export function topLembaga(limit?: number, tahun?: string) {
  return topLembagaApp(limit, tahun)
}

export function daftarGbPerTahun(tahun: string) {
  return daftarGbPerTahunApp(tahun)
}

export function daftarKasus() {
  return daftarKasusApp()
}

export function cariLembaga(q: string, limit?: number) {
  return cariLembagaApp(q, limit)
}

export function detailLembaga(id: string) {
  return detailLembagaApp(id)
}