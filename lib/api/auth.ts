import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import type {
  AuthzContext,
  AuthzDecision,
  AuthzSubject,
  PermissionAction,
} from '@/modules/authorization/domain/permissions'
import { loadAuthzSubject } from '@/lib/auth-subject'
import { requireModulePermission } from '@/modules/authorization/application/guard'
import { ApiError } from './errors'

export type AuthMethod = 'session' | 'api-key'

export type ApiPrincipal = {
  subject: AuthzSubject
  method: AuthMethod
  apiKeyId?: string
  apiKeyPermissions?: Record<string, string[]> | null
  /** ADR-019: hanya untuk principal berbasis sesi; api-key selalu undefined. */
  mustChangePassword?: boolean
}

function extractApiKey(request: Request): string | null {
  const direct = request.headers.get('x-api-key')
  if (direct) return direct.trim() || null
  const authz = request.headers.get('authorization')
  if (!authz) return null
  const [scheme, value] = authz.split(/\s+/, 2)
  if (scheme?.toLowerCase() === 'bearer' && value) return value.trim() || null
  return null
}

function parsePermissions(raw: unknown): Record<string, string[]> | null {
  if (!raw) return null
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw)
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, string[]>) : null
    } catch {
      return null
    }
  }
  if (typeof raw === 'object') return raw as Record<string, string[]>
  return null
}

const loadSubject = loadAuthzSubject

export async function authenticateRequest(request: Request): Promise<ApiPrincipal | null> {
  // 1) Try cookie/session auth
  const session = await auth.api.getSession({ headers: request.headers })
  if (session?.user) {
    const row = await prisma.user.findUnique({
      where: { id: (session.user as { id: string }).id },
      select: { id: true, role: true, accountType: true, deletedAt: true, nonaktifAt: true, mustChangePassword: true },
    })
    if (!row || row.deletedAt || row.nonaktifAt) {
      throw new ApiError('UNAUTHORIZED', 'Akun tidak aktif', 401)
    }
    const subject = await loadSubject(row)
    return {
      subject,
      method: 'session',
      mustChangePassword: row.mustChangePassword ?? false,
    }
  }

  // 2) Try API key auth
  const key = extractApiKey(request)
  if (!key) return null

  const verified = await auth.api.verifyApiKey({ body: { key } })
  if (!verified?.valid || !verified.key) {
    throw new ApiError('UNAUTHORIZED', 'API key tidak valid atau kedaluwarsa', 401)
  }

  const apiKeyRecord = verified.key as { id?: string; referenceId?: string; permissions?: unknown }
  const referenceId = apiKeyRecord.referenceId
  if (!referenceId) {
    throw new ApiError('UNAUTHORIZED', 'API key tidak memiliki pemilik', 401)
  }

  const user = await prisma.user.findUnique({
    where: { id: referenceId },
    select: { id: true, role: true, accountType: true, deletedAt: true, nonaktifAt: true },
  })
  if (!user || user.deletedAt || user.nonaktifAt) {
    throw new ApiError('UNAUTHORIZED', 'Pemilik API key tidak aktif', 401)
  }

  const subject = await loadSubject(user)
  return {
    subject,
    method: 'api-key',
    apiKeyId: apiKeyRecord.id,
    apiKeyPermissions: parsePermissions(apiKeyRecord.permissions),
  }
}

export async function requireAuth(request: Request): Promise<ApiPrincipal> {
  const principal = await authenticateRequest(request)
  if (!principal) {
    throw new ApiError('UNAUTHORIZED', 'Autentikasi diperlukan', 401)
  }
  return principal
}

export function requireApiKeyPermission(
  principal: ApiPrincipal,
  resource: string,
  action: string
): void {
  if (principal.method !== 'api-key') return
  const perms = principal.apiKeyPermissions
  if (!perms) {
    throw new ApiError('FORBIDDEN', 'API key tidak memiliki izin yang diperlukan', 403)
  }
  const allowed = perms[resource] ?? []
  if (!allowed.includes(action) && !allowed.includes('*')) {
    throw new ApiError('FORBIDDEN', `API key tidak memiliki izin ${resource}:${action}`, 403)
  }
}

export async function getOrganizationalIdentity(userId: string): Promise<{
  namaPengisi: string | null
  jabatanPengisi: string | null
  organisasiId: string | null
} | null> {
  const org = await prisma.organizationalAccount.findUnique({
    where: { userId },
    select: {
      unitId: true,
      unit: { select: { namaUnit: true } },
      user: { select: { name: true } },
    },
  })
  if (!org) return null
  return {
    namaPengisi: org.user.name ?? null,
    jabatanPengisi: org.unit.namaUnit ?? null,
    organisasiId: org.unitId,
  }
}

/**
 * Guard per-modul untuk rute API v1. Pakai matriks otorisasi yang sama dengan
 * halaman dan Server Action (modules/authorization). Catat `ACCESS_DENIED` ke
 * AuditLog saat ditolak, lalu lempar FORBIDDEN (403) agar jsonError memetakan
 * ke status HTTP yang tepat.
 */
export async function authorizeModulePermission(
  principal: ApiPrincipal,
  module: string,
  action: PermissionAction
): Promise<AuthzDecision> {
  const ctx: AuthzContext = { subject: principal.subject }
  try {
    return await requireModulePermission(ctx, module, action)
  } catch (error) {
    const err = error as Error & { code?: string }
    if (err.code === 'FORBIDDEN') {
      throw new ApiError('FORBIDDEN', err.message ?? 'Akses ditolak', 403)
    }
    throw error
  }
}
