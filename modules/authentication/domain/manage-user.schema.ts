// modules/authentication/domain/manage-user.schema.ts
// Validasi input aksi kelola akun OWNER.
import { z } from 'zod'
import { CREATABLE_ROLES } from './user.schema'

const email = z.string().trim().toLowerCase().pipe(z.email('Format email tidak valid'))
const userId = z.string().cuid()

export const updateUserSchema = z.object({
  userId,
  name: z.string().trim().min(1, 'Nama wajib diisi').max(120),
  email,
})

export const updateUserRoleSchema = z.object({
  userId,
  role: z.enum(CREATABLE_ROLES),
  unitId: z.string().cuid().nullable().optional(),
})

export const userIdSchema = z.object({ userId })

export const deleteUserSchema = z.object({
  userId,
  reason: z.string().trim().min(10, 'Alasan minimal 10 karakter').max(500),
  confirmEmail: email,
})
