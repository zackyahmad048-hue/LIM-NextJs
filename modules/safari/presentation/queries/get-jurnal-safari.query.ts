// modules/safari/presentation/queries/get-jurnal-safari.query.ts
// Dipanggil dari Server Component di dalam withModuleGuard (konteks tenant aktif).
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import { getJurnal } from '@/modules/safari/application/jurnal-safari'

const repo = new PrismaJurnalSafariRepository()
const delegasiRepo = new PrismaDelegasiRepository()

export async function getJurnalSafari(id: string) {
  return getJurnal(repo, id)
}

/**
 * Jurnal satu baris + nama delegasinya, untuk Dialog Detail.
 *
 * Nama delegasi tidak ikut di `JurnalHarianSafariRecord`, jadi diambil dengan satu
 * query tambahan. Hanya jalan saat dialog dibuka, bukan di setiap pemuatan daftar.
 */
export async function getJurnalDetailSafari(id: string) {
  const jurnal = await getJurnal(repo, id)
  const delegasi = await delegasiRepo.findDelegasiById(jurnal.delegasiId)
  return { ...jurnal, delegasiNama: delegasi?.namaLengkap ?? '' }
}
