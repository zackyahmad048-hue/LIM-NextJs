// modules/authentication/application/manage-users.ts
// Manajemen akun OWNER: guard di application, semua tulis lewat infrastructure.
import { randomBytes } from 'node:crypto'
import { ApiError } from '@/lib/api/errors'
import { CREATABLE_ROLES } from '../domain/user.schema'
import { perluUnit, tipeAkunDariPeran } from './create-user'
import {
  getUserForManage,
  hasActiveBlockingLinks,
  resetUserPassword as resetPasswordInDb,
  setUserNonaktif,
  softDeleteUser as softDeleteInDb,
  updateUserBasic,
  updateUserRoleAndUnit as updateRoleInDb,
} from '../infrastructure/manage-user.repository'
import type { Role } from '@/generated/client'

const CREATABLE = new Set<string>(CREATABLE_ROLES)

function kataSandiSementara() {
  return randomBytes(9).toString('base64url')
}

function assertOwner(actorRole: string) {
  if (actorRole !== 'OWNER') throw new ApiError('FORBIDDEN', 'Hanya OWNER yang dapat mengelola akun', 403)
}

async function assertTargetManageable(actorId: string, targetId: string) {
  const target = await getUserForManage(targetId)
  if (!target || target.deletedAt) throw new ApiError('NOT_FOUND', 'Akun tidak ditemukan', 404)
  if (target.role === 'OWNER' && target.id !== actorId) {
    throw new ApiError('FORBIDDEN', 'Akun OWNER lain tidak dapat diubah dari halaman ini', 403)
  }
  return target
}

export async function updateUserAccount(actorId: string, actorRole: string, input: { userId: string; name: string; email: string }) {
  assertOwner(actorRole)
  const target = await assertTargetManageable(actorId, input.userId)
  return updateUserBasic(actorId, input.userId, { name: input.name, email: input.email }, { name: target.name, email: target.email })
}

export async function updateUserRoleAndUnit(actorId: string, actorRole: string, input: { userId: string; role: string; unitId?: string | null }) {
  assertOwner(actorRole)
  const target = await assertTargetManageable(actorId, input.userId)
  // OWNER tidak bisa memberi/mencabut OWNER, termasuk pada akun sendiri.
  if (target.role === 'OWNER' || input.role === 'OWNER') {
    throw new ApiError('FORBIDDEN', 'Peran OWNER tidak dapat diberikan atau diubah dari halaman ini', 403)
  }
  if (!CREATABLE.has(input.role)) throw new ApiError('VALIDATION_ERROR', 'Peran tidak valid', 422)
  const role = input.role as Role
  const accountType = tipeAkunDariPeran(role)
  const butuhUnit = perluUnit(role)
  const unitId = butuhUnit ? (input.unitId || null) : null
  if (butuhUnit && !unitId) throw new ApiError('VALIDATION_ERROR', 'Unit wajib dipilih untuk peran ini', 422)

  return updateRoleInDb(actorId, {
    userId: input.userId,
    role,
    accountType,
    unitId,
    beforeRole: target.role,
    beforeAccountType: target.accountType,
    beforeUnitId: target.organizationalAccount?.unitId ?? null,
  })
}

export async function deactivateUser(actorId: string, actorRole: string, userId: string) {
  assertOwner(actorRole)
  const target = await assertTargetManageable(actorId, userId)
  if (target.id === actorId) throw new ApiError('FORBIDDEN', 'Anda tidak dapat menonaktifkan akun sendiri', 403)
  if (target.role === 'OWNER') throw new ApiError('FORBIDDEN', 'Akun OWNER tidak dapat dinonaktifkan dari halaman ini', 403)
  if (target.nonaktifAt) return target
  return setUserNonaktif(actorId, userId, new Date(), target.nonaktifAt)
}

export async function reactivateUser(actorId: string, actorRole: string, userId: string) {
  assertOwner(actorRole)
  const target = await getUserForManage(userId)
  if (!target || target.deletedAt) throw new ApiError('NOT_FOUND', 'Akun tidak ditemukan', 404)
  if (target.role === 'OWNER' && target.id !== actorId) throw new ApiError('FORBIDDEN', 'Akun OWNER lain tidak dapat diubah', 403)
  if (!target.nonaktifAt) return target
  return setUserNonaktif(actorId, userId, null, target.nonaktifAt)
}

export async function resetUserPassword(actorId: string, actorRole: string, userId: string) {
  assertOwner(actorRole)
  const target = await assertTargetManageable(actorId, userId)
  if (target.role === 'OWNER' && target.id !== actorId) throw new ApiError('FORBIDDEN', 'Akun OWNER lain tidak dapat diubah', 403)
  const temporaryPassword = kataSandiSementara()
  await resetPasswordInDb(actorId, userId, temporaryPassword, target.email)
  return { email: target.email, temporaryPassword }
}

export async function softDeleteUser(actorId: string, actorRole: string, input: { userId: string; reason: string; confirmEmail: string }) {
  assertOwner(actorRole)
  const target = await assertTargetManageable(actorId, input.userId)
  if (target.id === actorId) throw new ApiError('FORBIDDEN', 'Anda tidak dapat menghapus akun sendiri', 403)
  if (target.role === 'OWNER') throw new ApiError('FORBIDDEN', 'Akun OWNER tidak dapat dihapus dari halaman ini', 403)
  if (input.reason.trim().length < 10) throw new ApiError('VALIDATION_ERROR', 'Alasan minimal 10 karakter', 422)
  if (input.confirmEmail.trim().toLowerCase() !== target.email.toLowerCase()) {
    throw new ApiError('VALIDATION_ERROR', 'Konfirmasi email tidak cocok', 422)
  }
  const reasons = await hasActiveBlockingLinks(input.userId)
  if (reasons.length > 0) {
    throw new ApiError('CONFLICT', `Akun tidak bisa dihapus: ${reasons.join(', ')}`, 409)
  }
  return softDeleteInDb(actorId, input.userId, input.reason.trim(), { email: target.email, nonaktifAt: target.nonaktifAt })
}
