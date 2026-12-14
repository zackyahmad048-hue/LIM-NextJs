// modules/kepengurusan/domain/unit.schema.ts
import { z } from 'zod'

export const createUnitSchema = z.object({
  namaUnit: z.string().trim().min(1, 'Nama unit wajib diisi').max(150),
  levelCode: z.string().trim().min(1, 'Kode level wajib diisi').max(50),
  // ADR-018 PR-1: opsional sementara (kolom nullable); validasi wajib di PR-3.
  tingkat: z.enum(['PP', 'PW', 'PC']).optional(),
  wilayah: z.string().trim().max(100).optional().or(z.literal('').transform(() => undefined)),
  deskripsi: z.string().trim().max(1000).optional().or(z.literal('').transform(() => undefined)),
  parentId: z.string().cuid({ message: 'Induk unit tidak valid' }).optional(),
})

export type CreateUnitInput = z.infer<typeof createUnitSchema>

export const updateUnitSchema = createUnitSchema.partial()
export type UpdateUnitInput = z.infer<typeof updateUnitSchema>
