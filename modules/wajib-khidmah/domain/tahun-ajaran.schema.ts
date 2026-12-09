import { z } from 'zod'

// K5: jadwal pendaftaran & seleksi per tahun ajaran. Tanggal kosong = belum dibatasi.
const tanggal = z.preprocess(
  (v) => (v === '' ? undefined : v),
  z.coerce.date({ error: 'Tanggal tidak valid' }).optional()
)

export const updateJadwalTahunAjaranSchema = z
  .object({
    tahunAjaranId: z.string().trim().min(1, 'Tahun ajaran wajib dipilih'),
    tanggalBukaPendaftaran: tanggal,
    tanggalTutupPendaftaran: tanggal,
    tanggalSeleksiLembaga: tanggal,
  })
  .superRefine((v, ctx) => {
    if (v.tanggalBukaPendaftaran && v.tanggalTutupPendaftaran && v.tanggalTutupPendaftaran < v.tanggalBukaPendaftaran) {
      ctx.addIssue({
        code: 'custom',
        path: ['tanggalTutupPendaftaran'],
        message: 'Tanggal tutup harus setelah tanggal buka',
      })
    }
  })

export type UpdateJadwalTahunAjaranInput = z.infer<typeof updateJadwalTahunAjaranSchema>
