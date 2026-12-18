'use server'

import { revalidatePath } from 'next/cache'
import { getSession, runWithSessionTenant } from '@/lib/auth'
import { ApiError } from '@/lib/api/errors'
import { deactivateUser, reactivateUser, resetUserPassword, softDeleteUser, updateUserAccount, updateUserRoleAndUnit } from '@/modules/authentication/application/manage-users'
import { bolehDibuatDariForm } from '@/modules/authentication/application/opsi-buat-akun'
import { perluUnit } from '@/modules/authentication/application/create-user'
import { deleteUserSchema, updateUserRoleSchema, updateUserSchema, userIdSchema } from '@/modules/authentication/domain/manage-user.schema'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'

type OwnerSession = { ok: true; session: LIMSession } | { ok: false; error: string }

function ownerSession(session: LIMSession | null): OwnerSession {
  if (!session) return { ok: false, error: 'Silakan masuk kembali.' }
  if (session.user.role !== 'OWNER') return { ok: false, error: 'Hanya OWNER yang dapat mengelola akun.' }
  return { ok: true, session }
}

function err(error: unknown, fallback: string): ActionResult<never> {
  if (error instanceof ApiError) return { success: false, error: error.message, code: error.code }
  console.error('[manage-user]', error)
  return { success: false, error: fallback, code: 'INTERNAL_ERROR' }
}

export async function updateUserAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = updateUserSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const gate = ownerSession(await getSession() as LIMSession | null)
  if (!gate.ok) return { success: false, error: gate.error, code: 'FORBIDDEN' }

  return runWithSessionTenant(gate.session, async () => {
    try {
      const user = await updateUserAccount(gate.session.user.id, gate.session.user.role, parsed.data)
      revalidatePath('/dashboard/pengguna', 'page')
      return { success: true, data: { id: user.id } }
    } catch (e) { return err(e, 'Gagal menyimpan perubahan akun.') }
  })
}

export async function updateUserRoleAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = updateUserRoleSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }
  if (!bolehDibuatDariForm(parsed.data.role)) {
    return { success: false, error: 'Peran dikelola lewat modul Safari.', code: 'VALIDATION_ERROR' }
  }
  if (perluUnit(parsed.data.role) && !parsed.data.unitId) {
    return { success: false, errors: { unitId: ['Unit wajib dipilih untuk peran ini.'] } }
  }

  const gate = ownerSession(await getSession() as LIMSession | null)
  if (!gate.ok) return { success: false, error: gate.error, code: 'FORBIDDEN' }

  return runWithSessionTenant(gate.session, async () => {
    try {
      await updateUserRoleAndUnit(gate.session.user.id, gate.session.user.role, parsed.data)
      revalidatePath('/dashboard/pengguna', 'page')
      return { success: true, data: { id: parsed.data.userId } }
    } catch (e) { return err(e, 'Gagal mengubah peran akun.') }
  })
}

export async function deactivateUserAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = userIdSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const gate = ownerSession(await getSession() as LIMSession | null)
  if (!gate.ok) return { success: false, error: gate.error, code: 'FORBIDDEN' }

  return runWithSessionTenant(gate.session, async () => {
    try {
      await deactivateUser(gate.session.user.id, gate.session.user.role, parsed.data.userId)
      revalidatePath('/dashboard/pengguna', 'page')
      return { success: true, data: { id: parsed.data.userId } }
    } catch (e) { return err(e, 'Gagal menonaktifkan akun.') }
  })
}

export async function reactivateUserAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = userIdSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const gate = ownerSession(await getSession() as LIMSession | null)
  if (!gate.ok) return { success: false, error: gate.error, code: 'FORBIDDEN' }

  return runWithSessionTenant(gate.session, async () => {
    try {
      await reactivateUser(gate.session.user.id, gate.session.user.role, parsed.data.userId)
      revalidatePath('/dashboard/pengguna', 'page')
      return { success: true, data: { id: parsed.data.userId } }
    } catch (e) { return err(e, 'Gagal mengaktifkan akun.') }
  })
}

export async function resetPasswordAction(formData: FormData): Promise<ActionResult<{ email: string; temporaryPassword: string }>> {
  const parsed = userIdSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const gate = ownerSession(await getSession() as LIMSession | null)
  if (!gate.ok) return { success: false, error: gate.error, code: 'FORBIDDEN' }

  return runWithSessionTenant(gate.session, async () => {
    try {
      const result = await resetUserPassword(gate.session.user.id, gate.session.user.role, parsed.data.userId)
      revalidatePath('/dashboard/pengguna', 'page')
      return { success: true, data: result }
    } catch (e) { return err(e, 'Gagal mereset sandi.') }
  })
}

export async function deleteUserAction(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const parsed = deleteUserSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors }

  const gate = ownerSession(await getSession() as LIMSession | null)
  if (!gate.ok) return { success: false, error: gate.error, code: 'FORBIDDEN' }

  return runWithSessionTenant(gate.session, async () => {
    try {
      await softDeleteUser(gate.session.user.id, gate.session.user.role, parsed.data)
      revalidatePath('/dashboard/pengguna', 'page')
      return { success: true, data: { id: parsed.data.userId } }
    } catch (e) { return err(e, 'Gagal menghapus akun.') }
  })
}
