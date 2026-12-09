// modules/safari/domain/laporan-sidak.repository.ts

export interface LaporanSidakRecord {
  id: string
  delegasiId: string
  penilaiId: string
  tanggalSidak: Date
  kondisiKegiatan: string
  kondisiDelegasi: string
  kendala: string | null
  rekomendasi: string | null
  createdAt: Date
  updatedAt: Date
}

export interface CreateLaporanSidakData {
  delegasiId: string
  penilaiId: string
  tanggalSidak: Date
  kondisiKegiatan: string
  kondisiDelegasi: string
  kendala?: string
  rekomendasi?: string
}

export interface LaporanSidakRepository {
  create(data: CreateLaporanSidakData): Promise<LaporanSidakRecord>
  findByDelegasi(delegasiId: string): Promise<LaporanSidakRecord[]>
}
