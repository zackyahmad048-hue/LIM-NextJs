// lib/tenant-query-helpers.ts
// Helper for tenant-aware Prisma where clauses

import type { TenantContext } from "./tenant-context"

/**
 * Returns a partial where clause for tenant-scoped queries.
 * Only includes unitId filter when tenantContext has one (not OWNER/Central roles).
 */
export function tenantUnitIdFilter(
  tenantContext?: TenantContext | null
): { unitId: string } | Record<string, never> {
  return tenantContext?.unitId ? { unitId: tenantContext.unitId } : {}
}