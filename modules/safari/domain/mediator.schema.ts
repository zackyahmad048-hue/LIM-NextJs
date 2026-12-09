// modules/safari/domain/mediator.schema.ts
import { z } from 'zod'

export const createMediatorSchema = z.object({
  nama: z.string().trim().min(2, 'Nama minimal 2 karakter').max(200),
  noHp: z.string().trim().min(5, 'No HP minimal 5 karakter').max(30),
  email: z.string().email('Email tidak valid').optional().or(z.literal('').transform(() => undefined)),
  alamat: z.string().trim().max(500).optional().or(z.literal('').transform(() => undefined)),
  kecamatan: z.string().trim().min(2, 'Kecamatan wajib diisi'),
  kabupaten: z.string().trim().min(2, 'Kabupaten wajib diisi'),
  provinsi: z.string().trim().min(2, 'Provinsi wajib diisi'),
  peran: z.enum(['PENGHUBUNG', 'PENGANTAR', 'PENGELOL']).optional(),
  status: z.enum(['AKTIF', 'TIDAK_AKTIF']).optional(),
})

export type CreateMediatorInput = z.infer<typeof createMediatorSchema>

export const createDelegasiMediatorSchema = z.object({
  delegasiId: z.string().trim().min(1, 'Delegasi wajib dipilih'),
  mediatorId: z.string().trim().min(1, 'Mediator wajib dipilih'),
  tanggal: z.coerce.date(),
  aktivitas: z.string().trim().max(2000).optional().or(z.literal('').transform(() => undefined)),
})

export type CreateDelegasiMediatorInput = z.infer<typeof createDelegasiMediatorSchema>