// modules/safari/domain/basecamp.schema.ts
import { z } from 'zod'

export const createBasecampSchema = z.object({
  nama: z.string().trim().min(3, 'Nama minimal 3 karakter').max(200),
  alamat: z.string().trim().min(5, 'Alamat minimal 5 karakter'),
  provinsi: z.string().trim().min(2, 'Provinsi wajib diisi'),
  kabupaten: z.string().trim().min(2, 'Kabupaten wajib diisi'),
  kecamatan: z.string().trim().min(2, 'Kecamatan wajib diisi'),
  dusun: z.string().trim().max(100).optional().or(z.literal('').transform(() => undefined)),
  kapasitas: z.coerce.number().int().positive().optional(),
  penanggungJawab: z.string().trim().max(200).optional().or(z.literal('').transform(() => undefined)),
  noHp: z.string().trim().max(30).optional().or(z.literal('').transform(() => undefined)),
  status: z.enum(['AKTIF', 'TIDAK_AKTIF', 'DISELESAI']).optional(),
  panitiaSafariDaerahId: z.string().cuid({ message: 'Panitia tidak valid' }).optional(),
})

export type CreateBasecampInput = z.infer<typeof createBasecampSchema>

export const createDelegasiBasecampSchema = z.object({
  delegasiId: z.string().trim().min(1, 'Delegasi wajib dipilih'),
  basecampId: z.string().trim().min(1, 'Basecamp wajib dipilih'),
  tanggalMasuk: z.coerce.date(),
  tanggalKeluar: z.coerce.date().optional(),
  keterangan: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
})

export type CreateDelegasiBasecampInput = z.infer<typeof createDelegasiBasecampSchema>

export const updateBasecampSchema = z.object({
  nama: z.string().trim().min(3, 'Nama minimal 3 karakter').max(200).optional(),
  alamat: z.string().trim().min(5, 'Alamat minimal 5 karakter').optional(),
  provinsi: z.string().trim().min(2, 'Provinsi wajib diisi').optional(),
  kabupaten: z.string().trim().min(2, 'Kabupaten wajib diisi').optional(),
  kecamatan: z.string().trim().min(2, 'Kecamatan wajib diisi').optional(),
  dusun: z.string().trim().max(100).optional().or(z.literal('').transform(() => undefined)),
  kapasitas: z.coerce.number().int().positive().optional(),
  penanggungJawab: z.string().trim().max(200).optional().or(z.literal('').transform(() => undefined)),
  noHp: z.string().trim().max(30).optional().or(z.literal('').transform(() => undefined)),
  status: z.enum(['AKTIF', 'TIDAK_AKTIF', 'DISELESAI']).optional(),
  panitiaSafariDaerahId: z.string().cuid({ message: 'Panitia tidak valid' }).optional(),
}).refine((v) => Object.values(v).some((x) => x !== undefined), { message: 'Tidak ada perubahan' })

export type UpdateBasecampInput = z.infer<typeof updateBasecampSchema>
