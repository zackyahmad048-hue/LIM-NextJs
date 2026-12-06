// modules/shared/application/shared-types.ts
// Shared types and constants for dashboard data fetching

import type { Role, AccountType } from '@/generated/client'
import type { TenantContext } from '@/lib/tenant-context'

/**
 * Badge counts map for sidebar navigation badges.
 * Keys correspond to badge items in nav-config.ts.
 */
export interface DashboardBadgeCounts {
  [key: string]: number | undefined
}

/**
 * Shared actor type used across dashboard data fetching functions.
 * Provides role-based scoping and tenant context (unitId) for data isolation.
 */
export interface DashboardActor {
  id: string
  role: Role
  accountType?: AccountType
  unitId?: string | null
}

/**
 * Safari role allowlist for Safari-related data access.
 * These roles can see Safari jurnal pending approval and Safari badges.
 * Used by get-task-queue.ts and get-dashboard-badge-counts.ts.
 */
export const SAFARI_ROLE_ALLOWLIST = new Set([
  'OWNER',
  'ADMIN_BIDANG_SAFARI',
  'PW',
  'PC',
  'PANITIA_SAFARI_DAERAH',
])

/**
 * Builds a DashboardActor from session user and tenant context.
 * Use this instead of manually constructing { id, role, accountType, unitId }.
 */
export function buildDashboardActor(
  userId: string,
  role: Role,
  accountType?: AccountType | null,
  tenantContext?: TenantContext | null,
): DashboardActor {
  return {
    id: userId,
    role,
    accountType: accountType ?? undefined,
    unitId: tenantContext?.unitId ?? null,
  }
}