import type { Role } from '@/generated/client'
import type { AuthzContext, AuthzDecision, PermissionAction } from '../domain/permissions'
import {
  getModuleActionsForRole,
  getModuleScopeForRole,
  isModuleAllowed,
} from '../domain/matrix'
import { createAuditLog } from '@/modules/audit/application/audit-operations'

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
  const { subject } = ctx
  if (!isModuleAllowed(subject.role, module)) {
    return { allowed: false, reason: 'role_not_allowed' }
  }

  const allowedActions = getModuleActionsForRole(subject.role, module)
  if (!allowedActions.includes(action)) {
    return { allowed: false, reason: 'action_not_allowed' }
  }

  const scope = getModuleScopeForRole(subject.role, module)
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

/**
 * Tegakkan izin; catat `ACCESS_DENIED` ke AuditLog saat ditolak, lalu lempar FORBIDDEN.
 * Penulisan audit sengkap tidak boleh menghalalkan pembatalan aksi: jika gagal,
 * FORBIDDEN tetap dilempar.
 */
export async function requireModulePermission(
  ctx: AuthzContext,
  module: string,
  action: PermissionAction,
  meta?: { ipAddress?: string; requestId?: string }
): Promise<AuthzDecision> {
  const decision = checkModulePermission(ctx, module, action)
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
