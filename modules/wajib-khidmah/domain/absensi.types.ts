// modules/wajib-khidmah/domain/absensi.types.ts
import { z } from 'zod'

export const statusAbsensiEnum = ['HADIR', 'IZIN', 'SICK', 'ALFA', 'REMUKAN'] as const
export type StatusAbsensi = (typeof statusAbsensiEnum)[number]

export const createAbsensiSchema = z.object({
  penugasanId: z.string().trim().min(1, 'Penugasan wajib dipilih'),
  tanggal: z.string().datetime('Tanggal tidak valid'),
  status: z.enum(statusAbsensiEnum).default('HADIR'),
  jumlahJamaah: z.number().int().min(0).optional(),
  keterangan: z.string().trim().max(500).optional(),
})

export type CreateAbsensiInput = z.infer<typeof createAbsensiSchema>

export interface CreateAbsensiData {
  penugasanId: string
  userId: string
  tanggal: Date
  status: StatusAbsensi
  jumlahJamaah?: number
  keterangan?: string
}

export interface RekapBulanan {
  bulan: number
  tahun: number
  totalHadir: number
  totalIzin: number
  totalSick: number
  totalAlfa: number
  totalRemukan: number
  hariEfektif: number
  rataRataJamaah: number | null
  persentaseKehadiran: number
  detailHarian: RekapHarianDetail[]
}

export interface RekapHarianDetail {
  tanggal: Date
  hari: string
  status: StatusAbsensi
  jumlahJamaah?: number
  keterangan?: string
}