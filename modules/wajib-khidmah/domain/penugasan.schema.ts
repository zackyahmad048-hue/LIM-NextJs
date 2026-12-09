import { z } from 'zod'

// Penempatan guru bantu ke lembaga (F2) — dibuat setelah seleksi, langsung aktif untuk pelaporan.
const opsional = z.preprocess((v) => (v === '' ? undefined : v), z.string().trim().optional())
const tanggal = (label: string) => z.coerce.date({ error: `${label} tidak valid` })

export const createPenugasanSchema = z.object({
  guruBantuId: z.string().trim().min(1, 'Guru bantu wajib dipilih'),
  lembagaId: z.string().trim().min(1, 'Lembaga wajib dipilih'),
  dosenPenanggungId: z.string().trim().min(1, 'Penanggung jawab wajib dipilih'),
  mandatPengawasId: opsional,
  unitId: opsional,
  tanggalMulai: tanggal('Tanggal mulai'),
  tanggalSeleksi: z.preprocess((v) => (v === '' ? undefined : v), z.coerce.date({ error: 'Tanggal seleksi tidak valid' }).optional()),
  targetJamaahMingguan: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.coerce.number().int('Target jamaah harus bilangan bulat').min(1, 'Target jamaah minimal 1').optional()
  ),
})

export type CreatePenugasanInput = z.infer<typeof createPenugasanSchema>
