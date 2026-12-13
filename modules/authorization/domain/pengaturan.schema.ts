import { z } from 'zod'
import type { PermissionAction, Scope } from './permissions'

export const MODUL_DIKENAL = [
  'persuratan',
  'wajib-khidmah',
  'safari',
  'pesantren-ramadan',
  'falak',
  'cms',
  'dakwah-digital',
  'daerah-binaan',
  'kepengurusan',
  'pengguna',
] as const

export const ROLE_DIKENAL = [
  'OWNER',
  'ADMIN_SEKRETARIAT',
  'TIM_WAJIB_KHIDMAH',
  'CONTENT_MANAGER',
  'ADMIN_BIDANG_SAFARI',
  'ADMIN_BIDANG_PESANTREN_RAMADAN',
  'PW',
  'PC',
  'PAC',
  'PANITIA_SAFARI_DAERAH',
  'DELEGASI_SAFARI_DAERAH',
  'PENGAJAR_PESANTREN_RAMADAN',
  'GURU_BANTU',
  'LEMBAGA_EKSTERNAL',
  'PONDOK_INTERNAL',
] as const

export const AKSI_DIKENAL = ['read', 'create', 'update', 'delete', 'review', 'approve', 'send'] as const satisfies readonly PermissionAction[]

export const CAKUPAN_DIKENAL = ['global', 'pw', 'pc', 'lembaga', 'self'] as const satisfies readonly Scope[]

export const simpanMatrixSchema = z.object({
  modul: z.enum(MODUL_DIKENAL),
  role: z.enum(ROLE_DIKENAL),
  aksi: z.array(z.enum(AKSI_DIKENAL)).min(1, 'Pilih minimal satu aksi'),
  cakupan: z.enum(CAKUPAN_DIKENAL),
  aktif: z.boolean().default(true),
})

export type SimpanMatrixInput = z.infer<typeof simpanMatrixSchema>

export const simpanFlowSchema = z.object({
  modul: z.enum(MODUL_DIKENAL),
  tahap: z.string().trim().min(1, 'Tahap wajib diisi').max(60),
  role: z.enum(ROLE_DIKENAL),
  aksi: z.array(z.enum(AKSI_DIKENAL)).min(1, 'Pilih minimal satu aksi'),
  aktif: z.boolean().default(true),
})

export type SimpanFlowInput = z.infer<typeof simpanFlowSchema>

// Tahap flow yang gerbangnya membaca setelan ini saat runtime. Tahap di luar
// katalog ini tidak dapat disetel Owner (form hanya menawarkan katalog).
export const FLOW_KATALOG = [
  { modul: 'safari', tahap: 'laporan-dikirim', label: 'Laporan Safari menunggu review' },
  { modul: 'safari', tahap: 'jurnal-approval', label: 'Jurnal Safari menunggu approval' },
  { modul: 'persuratan', tahap: 'surat-siap-kirim', label: 'Surat siap dikirim' },
] as const
