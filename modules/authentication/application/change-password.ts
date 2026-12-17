// modules/authentication/application/change-password.ts
// ADR-019: ganti sandi di halaman wajib-ganti.
//
// Urutan verify -> matikan flag -> changePassword disengaja. changePassword
// Better Auth atomik hanya di dalam dirinya sendiri; update flag aplikasi
// tidak bisa ikut transaksi itu. Bila flag dimatikan setelah sandi berubah
// dan langkah itu gagal, user bisa terkunci dalam loop wajib-ganti.
// Dengan urutan ini: sandi lama terverifikasi dulu, flag mati, baru sandi
// diganti. Langkah terakhir gagal pun user tetap bisa login dengan sandi
// lama (flag sudah mati) — tidak terkunci, hanya tidak lagi dipaksa ganti.
import { auth } from '@/lib/auth'
import { clearMustChangePassword } from '../infrastructure/user.repository'

export async function ubahSandiSendiri(input: {
  userId: string
  currentPassword: string
  newPassword: string
  headers: Headers
}): Promise<void> {
  await auth.api.verifyPassword({
    body: { password: input.currentPassword },
    headers: input.headers,
  })
  await clearMustChangePassword(input.userId)
  await auth.api.changePassword({
    body: { currentPassword: input.currentPassword, newPassword: input.newPassword },
    headers: input.headers,
  })
}
