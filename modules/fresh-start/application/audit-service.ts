// Jejak audit minimal untuk perubahan hak akses dan penolakan akses (04.SECURITY.md §8).
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { Prisma } from '@/prisma/generated/fresh-start-client'

export async function catatAudit(input: {
  action: string
  actorEmail: string
  entity: string
  entityId: string
  metadata?: Prisma.InputJsonValue
}) {
  return freshPrisma.auditLog.create({ data: input })
}
