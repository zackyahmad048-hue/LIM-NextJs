import type { Role } from '@/generated/client'

export type BerandaKey = 'delegasi' | 'panitia' | 'wilayah' | 'admin-safari' | 'owner' | 'umum'

/**
 * Satu pemetaan peran -> beranda (dipakai /dashboard). Peran yang belum punya
 * beranda khusus di PR ini jatuh ke 'umum' (beranda sekarang); PR-b mengisi
 * 'wilayah', 'admin-safari', dan 'owner'.
 */
export const BERANDA_PER_PERAN: Record<Role, BerandaKey> = {
  OWNER: 'owner',
  ADMIN_SEKRETARIAT: 'admin-safari',
  TIM_WAJIB_KHIDMAH: 'umum',
  CONTENT_MANAGER: 'umum',
  ADMIN_BIDANG_SAFARI: 'admin-safari',
  ADMIN_BIDANG_PESANTREN_RAMADAN: 'umum',
  PW: 'wilayah',
  PC: 'wilayah',
  PAC: 'wilayah',
  PANITIA_SAFARI_DAERAH: 'panitia',
  DELEGASI_SAFARI_DAERAH: 'delegasi',
  PENGAJAR_PESANTREN_RAMADAN: 'umum',
  GURU_BANTU: 'umum',
  LEMBAGA_EKSTERNAL: 'umum',
  PONDOK_INTERNAL: 'umum',
}
