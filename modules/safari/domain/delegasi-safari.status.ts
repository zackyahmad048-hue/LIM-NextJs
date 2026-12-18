// modules/safari/domain/delegasi-safari.status.ts

export type StatusAkunDelegasi = 'aktif' | 'nonaktif'

/**
 * Status akun delegasi: aktif hanya bila akun tidak dinonaktifkan/dihapus
 * dan delegasinya masih berstatus AKTIF (bukan GUGUR/SELESAI/IZIN).
 */
export function statusAkunDelegasi(row: {
  status: string
  akunNonaktifAt: Date | null
  akunDihapusAt: Date | null
}): StatusAkunDelegasi {
  return row.status === 'AKTIF' && row.akunNonaktifAt === null && row.akunDihapusAt === null
    ? 'aktif'
    : 'nonaktif'
}
