// Application layer: pemetaan akun (email sesi) ke Panitia Safari Daerah.
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { FreshDb } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { SimpanAkunInput } from '@/modules/fresh-start/domain/akun.schema'

export async function findAkunByEmail(email: string, db: FreshDb = freshPrisma) {
  return db.akun.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: { id: true, nama: true, email: true, jenisAkun: true, panitiaSafariDaerahId: true },
  })
}

export async function listAkun(db: FreshDb = freshPrisma) {
  return db.akun.findMany({
    orderBy: { email: 'asc' },
    select: {
      id: true,
      nama: true,
      email: true,
      jenisAkun: true,
      panitiaSafariDaerah: { select: { kodeIndeks: true, nama: true } },
    },
  })
}

export async function simpanAkun(input: SimpanAkunInput, db: FreshDb = freshPrisma) {
  return db.akun.upsert({
    where: { email: input.email },
    create: input,
    update: { nama: input.nama, jenisAkun: input.jenisAkun, panitiaSafariDaerahId: input.panitiaSafariDaerahId },
  })
}
