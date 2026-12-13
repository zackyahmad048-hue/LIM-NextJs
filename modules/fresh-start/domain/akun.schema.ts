import { z } from 'zod'

export const simpanAkunSchema = z
  .object({
    nama: z.string().trim().min(1, 'Nama wajib diisi').max(100),
    email: z.string().trim().toLowerCase().email('Email tidak valid'),
    userId: z.string().trim().optional().transform((value) => value || null),
    jenisAkun: z.enum(['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_SAFARI_RAMADAN', 'PANITIA_SAFARI_DAERAH', 'DELEGASI_SAFARI_RAMADAN']),
    panitiaSafariDaerahId: z.string().trim().optional().transform((value) => value || null),
    delegasiSafariRamadanId: z.string().trim().optional().transform((value) => value || null),
  })
  .superRefine((input, ctx) => {
    const pengelola = input.jenisAkun === 'OWNER' || input.jenisAkun === 'ADMIN_SEKRETARIAT' || input.jenisAkun === 'ADMIN_SAFARI_RAMADAN'
    if (pengelola && input.panitiaSafariDaerahId) {
      ctx.addIssue({ code: 'custom', path: ['panitiaSafariDaerahId'], message: 'Pengelola tidak memiliki panitia' })
    }
    if (pengelola && input.delegasiSafariRamadanId) {
      ctx.addIssue({ code: 'custom', path: ['delegasiSafariRamadanId'], message: 'Pengelola tidak memiliki profil delegasi' })
    }
    if (input.jenisAkun === 'PANITIA_SAFARI_DAERAH') {
      if (!input.panitiaSafariDaerahId) {
        ctx.addIssue({ code: 'custom', path: ['panitiaSafariDaerahId'], message: 'Panitia wajib dipilih untuk akun panitia' })
      }
      if (input.delegasiSafariRamadanId) {
        ctx.addIssue({ code: 'custom', path: ['delegasiSafariRamadanId'], message: 'Akun panitia tidak memiliki profil delegasi' })
      }
    }
    if (input.jenisAkun === 'DELEGASI_SAFARI_RAMADAN') {
      if (!input.userId) {
        ctx.addIssue({ code: 'custom', path: ['userId'], message: 'User ID wajib diisi untuk akun delegasi' })
      }
      if (!input.panitiaSafariDaerahId) {
        ctx.addIssue({ code: 'custom', path: ['panitiaSafariDaerahId'], message: 'Panitia wajib dipilih untuk akun delegasi' })
      }
      if (!input.delegasiSafariRamadanId) {
        ctx.addIssue({ code: 'custom', path: ['delegasiSafariRamadanId'], message: 'Profil delegasi wajib dipilih untuk akun delegasi' })
      }
    }
  })

export type SimpanAkunInput = z.infer<typeof simpanAkunSchema>
