// modules/authentication/presentation/actions/create-user.action.ts
'use server'

import { revalidatePath } from 'next/cache'
import { getSession, runWithSessionTenant } from '@/lib/auth'
import { ApiError } from '@/lib/api/errors'
import { createUserSchema } from '@/modules/authentication/domain/user.schema'
import {
  createUserAccount,
  perluUnit,
  tipeAkunDariPeran,
  UserError,
} from '@/modules/authentication/application/create-user'
import { bolehDibuatDariForm } from '@/modules/authentication/application/opsi-buat-akun'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'

// Akun yang dibuat admin memakai sandi sementara → wajib ganti saat pertama masuk.
const WAJIB_GANTI_SANDI = true

// Pesan validasi bahasa sehari-hari — tanpa istilah teknis (cuid, unitId).
const PESAN_VALIDASI: Record<string, string> = {
  name: 'Nama wajib diisi (maksimal 120 huruf).',
  email: 'Alamat email belum benar.',
  password: 'Kata sandi minimal 8 karakter.',
  role: 'Pilih peran pengguna.',
  unitId: 'Pilih unit untuk peran ini.',
}

export async function createUserAction(
  formData: FormData
): Promise<ActionResult<{ id: string; name: string; email: string; mustChangePassword: boolean }>> {
  const raw: Record<string, unknown> = Object.fromEntries(formData)
  const peran = typeof raw.role === 'string' ? raw.role : ''

  // Peran yang tidak dibuat lewat form ini ditolak di server, bukan hanya disembunyikan.
  if (peran && !bolehDibuatDariForm(peran)) {
    return { success: false, errors: { role: ['Peran ini tidak bisa dibuat dari form ini.'] } }
  }

  // Form tidak mengirim tipe akun: diturunkan dari peran yang dipilih.
  raw.accountType = tipeAkunDariPeran(peran)
  // Unit hanya berlaku untuk peran organisasi; jangan ikut tersimpan untuk peran lain.
  if (!perluUnit(peran)) delete raw.unitId

  const parsed = createUserSchema.safeParse(raw)
  if (!parsed.success) {
    const errors: Record<string, string[]> = {}
    for (const field of Object.keys(parsed.error.flatten().fieldErrors)) {
      errors[field] = [PESAN_VALIDASI[field] ?? 'Periksa kembali isian ini.']
    }
    return { success: false, errors }
  }

  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Silakan masuk kembali sebelum membuat akun.' }

  return runWithSessionTenant(session, async () => {
    if (session.user.role !== 'OWNER') {
      return { success: false, error: 'Hanya Owner yang dapat membuat akun baru.' }
    }

    try {
      const user = await createUserAccount(parsed.data, { mustChangePassword: WAJIB_GANTI_SANDI })
      revalidatePath('/dashboard/pengguna', 'page')
      return {
        success: true,
        data: {
          id: user.id,
          name: parsed.data.name,
          email: parsed.data.email,
          mustChangePassword: WAJIB_GANTI_SANDI,
        },
      }
    } catch (error) {
      console.error('[createUserAction]', error)
      if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
      if (error instanceof UserError) return { success: false, error: error.message }
      return { success: false, error: 'Akun belum berhasil dibuat. Coba lagi sebentar.' }
    }
  })
}
