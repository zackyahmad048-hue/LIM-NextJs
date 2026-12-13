// Application layer: pemetaan akun (email sesi) ke Panitia Safari Daerah.
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { FreshDb } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { SimpanAkunInput } from '@/modules/fresh-start/domain/akun.schema'

export async function findAkunByEmail(email: string, db: FreshDb = freshPrisma) {
  return db.akun.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: { id: true, nama: true, email: true, userId: true, jenisAkun: true, panitiaSafariDaerahId: true, delegasiSafariRamadanId: true },
  })
}

export async function listAkun(db: FreshDb = freshPrisma) {
  return db.akun.findMany({
    orderBy: { email: 'asc' },
    select: {
      id: true,
      nama: true,
      email: true,
      userId: true,
      jenisAkun: true,
      panitiaSafariDaerah: { select: { kodeIndeks: true, nama: true } },
      delegasiSafariRamadan: { select: { namaDelegasi: true } },
    },
  })
}

export async function findAkunByUserId(userId: string, db: FreshDb = freshPrisma) {
  return db.akun.findUnique({
    where: { userId: userId.trim() },
    select: { id: true, nama: true, email: true, userId: true, jenisAkun: true, panitiaSafariDaerahId: true, delegasiSafariRamadanId: true },
  })
}

// Resolusi aktor delegasi: profil milik akun login ini, hanya untuk Akun Delegasi.
export async function resolveDelegasiIdByUserId(userId: string, db: FreshDb = freshPrisma): Promise<string | null> {
  const akun = await findAkunByUserId(userId, db)
  return akun?.jenisAkun === 'DELEGASI_SAFARI_RAMADAN' ? akun.delegasiSafariRamadanId : null
}

export async function simpanAkun(input: SimpanAkunInput, db: FreshDb = freshPrisma) {
  if (input.delegasiSafariRamadanId) {
    const delegasi = await db.delegasiSafariRamadan.findUnique({
      where: { id: input.delegasiSafariRamadanId },
      select: { panitiaSafariDaerahId: true },
    })
    if (!delegasi) throw new Error('Profil delegasi tidak ditemukan.')
    if (delegasi.panitiaSafariDaerahId !== input.panitiaSafariDaerahId) {
      throw new Error('Panitia akun delegasi harus sama dengan panitia profil delegasi.')
    }
  }
  return db.akun.upsert({
    where: { email: input.email },
    create: input,
    update: {
      nama: input.nama,
      userId: input.userId,
      jenisAkun: input.jenisAkun,
      panitiaSafariDaerahId: input.panitiaSafariDaerahId,
      delegasiSafariRamadanId: input.delegasiSafariRamadanId,
    },
  })
}
