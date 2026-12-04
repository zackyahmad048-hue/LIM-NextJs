// modules/wajib-khidmah/domain/absensi.repository.ts
import type { AbsensiHarian } from '@/generated/client'
import type { RekapBulanan, RekapHarianDetail, StatusAbsensi } from './absensi.types'

export interface AbsensiRepository {
  findOrCreate(
    penugasanId: string,
    userId: string,
    tanggal: Date,
    data: { status: StatusAbsensi; jumlahJamaah?: number | null; keterangan?: string | null }
  ): Promise<AbsensiHarian>

  findByPenugasanAndTanggal(
    penugasanId: string,
    userId: string,
    tanggal: Date
  ): Promise<AbsensiHarian | null>

  listByPenugasan(
    penugasanId: string,
    tanggalMulai: Date,
    tanggalSelesai: Date
  ): Promise<AbsensiHarian[]>

  listByGuruBantu(
    guruBantuId: string,
    tanggalMulai: Date,
    tanggalSelesai: Date
  ): Promise<AbsensiHarian[]>

  rekapBulanan(
    penugasanId: string,
    bulan: number,
    tahun: number
  ): Promise<RekapBulanan | null>

  rekapDetailHarian(
    penugasanId: string,
    tanggal: Date
  ): Promise<RekapHarianDetail | null>
}