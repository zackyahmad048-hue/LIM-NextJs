// modules/safari/presentation/queries/daftar-belum-mengisi.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import { daftarBelumMengisi, type JurnalActor } from '@/modules/safari/application/jurnal-safari'

const repo = new PrismaJurnalSafariRepository()

export async function daftarBelumMengisiPage(actor: JurnalActor, tanggal: Date) {
  return daftarBelumMengisi(repo, actor, tanggal)
}
