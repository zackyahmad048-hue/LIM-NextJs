import { AsyncLocalStorage } from 'node:async_hooks'
import type { AuthzSubject } from '@/modules/authorization/domain/permissions'

export type TenantContext = {
  scope: 'PUSAT' | 'UNIT' | 'LEMBAGA' | 'SELF' | 'PUBLIC'
  unitId: string | null
  userId: string | null
  txActive?: boolean
}

// Next bundles this module separately for RSC and lib/prisma; keep one store process-wide
// or tenant set_config reads a different ALS instance and RLS silently returns no rows.
const globalForTenant = globalThis as unknown as { tenantAls?: AsyncLocalStorage<TenantContext> }
const tenantAls = (globalForTenant.tenantAls ??= new AsyncLocalStorage<TenantContext>())

export function getTenantContext(): TenantContext | null {
  return tenantAls.getStore() ?? null
}

export function tenantContextFromSubject(subject: AuthzSubject | null): TenantContext {
  if (!subject) return { scope: 'PUBLIC', unitId: null, userId: null }
  return {
    scope: subject.scope ?? 'SELF',
    unitId: subject.unitId ?? subject.organisasiId ?? null,
    userId: subject.userId,
  }
}

export async function runWithTenantContext<T>(ctx: TenantContext, fn: () => Promise<T>): Promise<T> {
  // Async wrapper keeps the ALS store visible to Prisma query extensions; a sync
  // callback returning a Prisma promise loses it and RLS silently returns 0 rows.
  return tenantAls.run(ctx, async () => fn())
}
