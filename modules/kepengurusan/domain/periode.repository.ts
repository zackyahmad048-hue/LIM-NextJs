// modules/kepengurusan/domain/periode.repository.ts
import type { PeriodeKhidmat } from '@/generated/client'

export interface PeriodeRepository {
  create(data: { namaPeriode: string; tahunMulai: number; tahunSelesai: number; isActive?: boolean }): Promise<PeriodeKhidmat>
  list(): Promise<PeriodeKhidmat[]>
  findById(id: string): Promise<PeriodeKhidmat | null>
  update(id: string, data: { namaPeriode?: string; tahunMulai?: number; tahunSelesai?: number; isActive?: boolean }): Promise<PeriodeKhidmat>
  remove(id: string): Promise<{ id: string }>
}
