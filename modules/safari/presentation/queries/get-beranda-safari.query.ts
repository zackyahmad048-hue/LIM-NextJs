// modules/safari/presentation/queries/get-beranda-safari.query.ts
// Dipanggil dari Server Component di dalam runWithSessionTenant (konteks tenant aktif).
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import { PrismaLaporanSafariRepository } from '@/modules/safari/infrastructure/prisma-laporan-safari.repository'
import { getBerandaDelegasi, getBerandaPanitia, type BerandaActor } from '@/modules/safari/application/get-beranda'

const jurnalRepo = new PrismaJurnalSafariRepository()
const delegasiRepo = new PrismaDelegasiRepository()
const laporanRepo = new PrismaLaporanSafariRepository()

export async function getBerandaDelegasiPage(actor: BerandaActor) {
  return getBerandaDelegasi(jurnalRepo, delegasiRepo, actor)
}

export async function getBerandaPanitiaPage(actor: BerandaActor) {
  return getBerandaPanitia(jurnalRepo, delegasiRepo, laporanRepo, actor)
}
