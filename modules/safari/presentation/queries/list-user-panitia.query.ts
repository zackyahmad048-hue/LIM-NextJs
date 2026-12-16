// modules/safari/presentation/queries/list-user-panitia.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaUserPanitiaRepository } from '@/modules/safari/infrastructure/prisma-user-panitia.repository'
import { listTautanAkun, type UserPanitiaActor } from '@/modules/safari/application/user-panitia'

const repo = new PrismaUserPanitiaRepository()

export async function listUserPanitia(actor: UserPanitiaActor) {
  return listTautanAkun(repo, actor)
}
