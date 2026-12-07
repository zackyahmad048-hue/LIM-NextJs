// modules/authentication/presentation/actions/audit-org-accounts.action.ts
'use server'

import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { listOrphanedOrgAccounts } from '@/modules/authentication/application/audit-org-accounts'
import type { ActionResult } from '@/types/api'
import type { LIMSession } from '@/types/auth'

export async function auditOrgAccountsAction(): Promise<ActionResult<{ id: string; name: string | null; email: string; role: string; accountType: string; createdAt: Date }[]>> {
  const session = (await getSession()) as LIMSession | null
  if (!session) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }

  const decision = await authorizePage(session, 'pengguna', 'read')
  if (!decision.allowed) {
    return { success: false, error: 'Forbidden: Anda tidak memiliki izin untuk melihat akun.', code: 'FORBIDDEN' }
  }

  return runWithSessionTenant(session, async () => {
    const orphans = await listOrphanedOrgAccounts()
    return { success: true, data: orphans }
  })
}
