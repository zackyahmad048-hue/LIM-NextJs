import type { Role } from '@/generated/client'
import type { AuthzContext, AuthzDecision, PermissionAction } from '../domain/permissions'
import {
  getModuleActionsForRole,
  getModuleScopeForRole,
  isModuleAllowed,
} from '../domain/matrix'
import { createAuditLog } from '@/modules/audit/application/audit-operations'
import { muatFlow, muatMatrixEfektif, type MatrixEfektif } from './matrix-pengaturan'

export function checkLetterPermission(
  ctx: AuthzContext,
  action: PermissionAction
): AuthzDecision {
  return checkModulePermission(ctx, 'persuratan', action)
}

export function checkModulePermission(
  ctx: AuthzContext,
  module: string,
  action: PermissionAction
): AuthzDecision {
  return keputusanDenganEfektif(ctx, module, action, null)
}

// Keputusan dengan override setelan Owner bila ada; tanpa override perilakunya
// persis matrix.ts di kode. Baris override nonaktif berarti cabut total.
export function keputusanDenganEfektif(
  ctx: AuthzContext,
  module: string,
  action: PermissionAction,
  efektif: MatrixEfektif | null
): AuthzDecision {
  const { subject } = ctx
  if (!efektif && !isModuleAllowed(subject.role, module)) {
    return { allowed: false, reason: 'role_not_allowed' }
  }

  const allowedActions = efektif ? (efektif.aktif ? efektif.aksi : []) : getModuleActionsForRole(subject.role, module)
  if (!allowedActions.includes(action)) {
    return { allowed: false, reason: 'action_not_allowed' }
  }

  const scope = efektif ? efektif.cakupan : getModuleScopeForRole(subject.role, module)
  if (!scope) return { allowed: false, reason: 'scope_undefined' }

  if (scope === 'global') {
    return { allowed: true, scope }
  }

  // Org-scoped: PW/PC hanya boleh data organisasinya sendiri.
  if (scope === 'pw' || scope === 'pc') {
    if (!subject.organisasiId) {
      return { allowed: false, reason: 'missing_subject_org', scope }
    }
    if (ctx.resourceOrgId && ctx.resourceOrgId !== subject.organisasiId) {
      return { allowed: false, reason: 'cross_org_access', scope }
    }
    return { allowed: true, scope }
  }

  // Lembaga / self: hanya data milik subjek itu sendiri.
  if (scope === 'self' || scope === 'lembaga') {
    if (ctx.resourceOwnerId && ctx.resourceOwnerId !== subject.userId) {
      return { allowed: false, reason: 'not_owner', scope }
    }
    return { allowed: true, scope }
  }

  return { allowed: false, reason: 'unknown_scope' }
}

export function canRoleDo(role: Role, actions: PermissionAction[], action: PermissionAction): boolean {
  return actions.includes(action)
}

export function requireAllowed(decision: AuthzDecision): void {
  if (!decision.allowed) {
    const err = new Error(decision.reason ?? 'forbidden')
    ;(err as Error & { code?: string }).code = 'FORBIDDEN'
    throw err
  }
}

// Keputusan sadar-setelan: muat override matrix (dan flow bila tahap diberikan)
// dari database, lalu putuskan. Tanpa baris setelan, fallback penuh ke kode.
export async function buatKeputusanEfektif(
  ctx: AuthzContext,
  module: string,
  action: PermissionAction,
  tahap?: string
): Promise<AuthzDecision> {
  const efektifMap = await muatMatrixEfektif(ctx.subject.role)
  const decision = keputusanDenganEfektif(ctx, module, action, efektifMap.get(module) ?? null)
  if (!tahap) return decision
  const flow = await muatFlow(module, tahap, ctx.subject.role)
  if (flow.diatur && (!flow.aktif || !flow.aksi.includes(action))) {
    return { allowed: false, reason: 'flow_not_allowed', scope: decision.scope }
  }
  return decision
}

/**
 * Tegakkan izin; catat `ACCESS_DENIED` ke AuditLog saat ditolak, lalu lempar FORBIDDEN.
 * Penulisan audit sengkap tidak boleh menghalalkan pembatalan aksi: jika gagal,
 * FORBIDDEN tetap dilempar.
 */
export async function requireModulePermission(
  ctx: AuthzContext,
  module: string,
  action: PermissionAction,
  meta?: { ipAddress?: string; requestId?: string; status?: string }
): Promise<AuthzDecision> {
  const decision = await buatKeputusanEfektif(ctx, module, action, meta?.status)
  if (decision.allowed) return decision

  try {
    await createAuditLog({
      userId: ctx.subject.userId,
      action: 'ACCESS_DENIED',
      entity: module,
      entityId: ctx.resourceOwnerId ?? ctx.resourceOrgId ?? 'unknown',
      metadata: JSON.stringify({
        attemptedAction: action,
        module,
        userRole: ctx.subject.role,
        reason: decision.reason,
        scope: decision.scope,
      }),
      ipAddress: meta?.ipAddress,
      requestId: meta?.requestId,
    })
  } catch {
    // Audit gagal ditulis tidak boleh mengubah keputusan FORBIDDEN.
  }

  requireAllowed(decision)
  return decision // tidak tercapai
}
