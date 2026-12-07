// modules/authentication/application/audit-org-accounts.ts
import { prisma } from '@/lib/prisma'

export interface OrphanedOrgAccount {
  id: string
  name: string | null
  email: string
  role: string
  accountType: string
  createdAt: Date
}

/** Akun organisasi yang belum terhubung ke unit (OrganizationalAccount kosong). Hanya laporan. */
export async function listOrphanedOrgAccounts(): Promise<OrphanedOrgAccount[]> {
  const users = await prisma.user.findMany({
    where: {
      accountType: 'ORGANIZATIONAL',
      organizationalAccount: null,
      deletedAt: null,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      accountType: true,
      createdAt: true,
    },
    orderBy: { createdAt: 'asc' },
  })
  return users
}
