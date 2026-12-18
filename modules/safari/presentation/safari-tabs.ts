import type { Role } from '@/generated/client'

export interface TabSafari {
  key: string
  label: string
  judul: string
  deskripsi?: string
  roles: Role[]
}

const SEMUA_ROLE: Role[] = [
  'OWNER',
  'ADMIN_SEKRETARIAT',
  'ADMIN_BIDANG_SAFARI',
  'PW',
  'PC',
  'PANITIA_SAFARI_DAERAH',
  'DELEGASI_SAFARI_DAERAH',
]
const PENGELOLA: Role[] = ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI']
const WILAYAH: Role[] = ['PW', 'PC']

/**
 * Tab di hub `/dashboard/safari/delegasi`. Urutan = urutan tampil.
 *
 * `roles` adalah penjaga di server: tab yang tidak berhak tidak dirender DAN
 * tidak bisa dibuka lewat URL manual. Menyembunyikan tab dari UI saja tidak
 * cukup, karena URL bisa diketik langsung.
 */
export const TAB_SAFARI: TabSafari[] = [
  { key: 'delegasi', label: 'Delegasi', judul: 'Safari Ramadan: Delegasi', roles: SEMUA_ROLE },
  {
    key: 'panitia',
    label: 'Panitia',
    judul: 'Panitia Safari Daerah',
    deskripsi: 'Satu panitia untuk setiap kepengurusan',
    roles: [...PENGELOLA, ...WILAYAH],
  },
  {
    key: 'basecamp',
    label: 'Basecamp',
    judul: 'Safari Ramadan: Basecamp',
    deskripsi: 'Tempat tinggal delegasi (kapasitas maksimal 4 orang)',
    roles: SEMUA_ROLE,
  },
  { key: 'sidak', label: 'Sidak', judul: 'Safari Ramadan: Laporan Sidak', roles: [...PENGELOLA, ...WILAYAH] },
  {
    key: 'akun-panitia',
    label: 'Akun panitia',
    judul: 'Akun Panitia Safari',
    deskripsi: 'Tautkan akun berrole PANITIA_SAFARI_DAERAH ke panitia (satu akun satu panitia)',
    roles: ['OWNER', 'ADMIN_SEKRETARIAT'],
  },
]

/** Tab yang boleh dilihat sebuah peran, sesuai urutan `TAB_SAFARI`. */
export function tabYangBoleh(role: Role | undefined | null): TabSafari[] {
  if (!role) return []
  return TAB_SAFARI.filter((t) => t.roles.includes(role))
}

/** True bila peran boleh membuka tab itu. Dipakai hub untuk menolak URL manual. */
export function tabBoleh(role: Role | undefined | null, key: string): boolean {
  return tabYangBoleh(role).some((t) => t.key === key)
}
