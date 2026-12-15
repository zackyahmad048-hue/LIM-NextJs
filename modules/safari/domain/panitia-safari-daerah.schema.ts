// modules/safari/domain/panitia-safari-daerah.schema.ts
import { z } from 'zod'

// ADR-018 PR-3: kode indeks diisi pengurus yang menaungi; sistem hanya
// memvalidasi tidak kosong + unik global (di application/infrastructure).
export const createPanitiaSafariDaerahSchema = z.object({
  nama: z.string().trim().min(1, 'Nama panitia wajib diisi').max(150),
  kodeIndeks: z.string().trim().min(1, 'Kode indeks wajib diisi').max(50),
  unitId: z.string().cuid({ message: 'Unit induk tidak valid' }),
})

export type CreatePanitiaSafariDaerahInput = z.infer<typeof createPanitiaSafariDaerahSchema>

// unitId tidak boleh diubah lewat update (induk tetap); kodeIndeks hanya
// boleh diubah PUSAT (dicek di application).
export const updatePanitiaSafariDaerahSchema = z
  .object({
    nama: z.string().trim().min(1, 'Nama panitia wajib diisi').max(150).optional(),
    kodeIndeks: z.string().trim().min(1, 'Kode indeks wajib diisi').max(50).optional(),
  })
  .refine((v) => v.nama !== undefined || v.kodeIndeks !== undefined, {
    message: 'Tidak ada perubahan',
  })

export type UpdatePanitiaSafariDaerahInput = z.infer<typeof updatePanitiaSafariDaerahSchema>
