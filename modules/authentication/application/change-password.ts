// modules/authentication/application/change-password.ts
// ADR-019: ganti sandi di halaman wajib-ganti. Verifikasi + hash tetap di Better Auth
// (auth.api.changePassword); aplikasi hanya mematikan flag setelahnya.
import { auth } from '@/lib/auth'
import { clearMustChangePassword } from '../infrastructure/user.repository'

export async function ubahSandiSendiri(input: {
  userId: string
  currentPassword: string
  newPassword: string
  headers: Headers
}): Promise<void> {
  await auth.api.changePassword({
    body: { currentPassword: input.currentPassword, newPassword: input.newPassword },
    headers: input.headers,
  })
  await clearMustChangePassword(input.userId)
}
