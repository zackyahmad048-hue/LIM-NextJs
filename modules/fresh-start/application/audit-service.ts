// Jejak audit minimal untuk perubahan hak akses dan penolakan akses (04.SECURITY.md §8).
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { FreshDb } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { Prisma } from '@/prisma/generated/fresh-start-client'

export async function catatAudit(
  input: {
    action: string
    actorEmail: string
    entity: string
    entityId: string
    metadata?: Prisma.InputJsonValue
  },
  db: FreshDb = freshPrisma,
) {
  return db.auditLog.create({ data: input })
}
