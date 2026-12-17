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

// ADR-019 PR-6c-1: satu-satunya sumber daftar role yang boleh menghapus laporan DIKIRIM
// (koreksi salah kirim). ADMIN_BIDANG_SAFARI sengaja tidak termasuk.
export const OWNER_SEKRETARIAT_ROLES: readonly Role[] = ['OWNER', 'ADMIN_SEKRETARIAT']

export function isOwnerOrSekretariat(role: Role): boolean {
  return OWNER_SEKRETARIAT_ROLES.includes(role)
}

// ADR-019 (Owner 17 Des 2026): hapus keras jurnal & laporan Safari HANYA OWNER
// (ADMIN_SEKRETARIAT/ADMIN_BIDANG_SAFARI tetap boleh create/read/update).
export function isOwner(role: Role): boolean {
  return role === 'OWNER'
}

// Satu-satunya daftar role berscope PUSAT (tenant). Dipakai bersama oleh
// lib/auth-subject (resolveTenantScope) dan domain/matrix (scope global) —
// jangan duplikasi daftar ini di tempat lain.
export const PUSAT_ROLES: readonly Role[] = [
  'OWNER',
  'ADMIN_SEKRETARIAT',
  'TIM_WAJIB_KHIDMAH',
  'CONTENT_MANAGER',
  'ADMIN_BIDANG_SAFARI',
  'ADMIN_BIDANG_PESANTREN_RAMADAN',
]

export function isPusatRole(role: Role): boolean {
  return PUSAT_ROLES.includes(role)
}

export type AuthzDecision = {
  allowed: boolean
  reason?: string
  scope?: Scope
}
