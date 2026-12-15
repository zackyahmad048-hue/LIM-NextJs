import type { Role } from '@/generated/client'

export type Scope = 'global' | 'pw' | 'pc' | 'lembaga' | 'self'

export type PermissionAction = 'read' | 'create' | 'update' | 'delete' | 'review' | 'approve' | 'send'

export type Resource =
  | 'letters'
  | 'letter_logs'
  | 'uploads'
  | 'wajib_khidmah'
  | 'safari'
  | 'pesantren'
  | 'falak'
  | 'cms'
  | 'dakwah'
  | 'daerah_binaan'
  | 'users'
  | 'audit'
  | 'public_verification'

export type ResourcePermission = {
  roles: Role[]
  scope: Scope
  actions: PermissionAction[]
}

export type ModuleMatrix = Record<string, ResourcePermission>

export type TenantScope = 'PUSAT' | 'UNIT' | 'LEMBAGA' | 'SELF' | 'PUBLIC'

export type AuthzSubject = {
  userId: string
  role: Role
  accountType?: string | null
  organisasiId?: string | null
  unitId?: string | null
  lembagaId?: string | null
  penugasanStrukturalId?: string | null
  scope?: TenantScope
}

export type AuthzContext = {
  subject: AuthzSubject
  resourceOwnerId?: string | null
  resourceOrgId?: string | null
  resourceLembagaId?: string | null
}

// ADR-018 PR-3 koreksi: pengelola panitia bersifat eksplisit per role,
// BUKAN semua role berscope PUSAT (mis. CONTENT_MANAGER/TIM_WAJIB_KHIDMAH
// berscope PUSAT untuk tenant, tetapi bukan pengelola panitia).
export const PANITIA_MANAGER_ROLES: readonly Role[] = [
  'OWNER',
  'ADMIN_SEKRETARIAT',
  'ADMIN_BIDANG_SAFARI',
]

export function isPanitiaManager(role: Role): boolean {
  return PANITIA_MANAGER_ROLES.includes(role)
}

export function isOwner(role: Role): boolean {
  return role === 'OWNER'
}

export type AuthzDecision = {
  allowed: boolean
  reason?: string
  scope?: Scope
}
