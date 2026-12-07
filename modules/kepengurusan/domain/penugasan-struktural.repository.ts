// modules/kepengurusan/domain/penugasan-struktural.repository.ts
import type { PenugasanStruktural } from '@/generated/client'

export interface PenugasanStrukturalRepository {
  create(data: { userId: string; jabatanId: string; periodeId: string; tanggalMulai?: Date | null; tanggalSelesai?: Date | null; isActive?: boolean }): Promise<PenugasanStruktural>
  list(): Promise<PenugasanStruktural[]>
  findById(id: string): Promise<PenugasanStruktural | null>
  update(id: string, data: { userId?: string; jabatanId?: string; periodeId?: string; tanggalMulai?: Date | null; tanggalSelesai?: Date | null; isActive?: boolean }): Promise<PenugasanStruktural>
  remove(id: string): Promise<{ id: string }>
}
