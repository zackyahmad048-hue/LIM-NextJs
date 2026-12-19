// modules/safari/presentation/queries/get-beranda-safari.query.ts
// Dipanggil dari Server Component di dalam runWithSessionTenant (konteks tenant aktif).
// Tiap fungsi dibungkus cache() React: blok beranda yang memakai data sama dalam
// satu request hanya menjalankan query sekali (tanpa N+1).
import { cache } from 'react'
import { PrismaDelegasiRepository } from '@/modules/safari/infrastructure/prisma-delegasi.repository'
import { PrismaJurnalSafariRepository } from '@/modules/safari/infrastructure/prisma-jurnal-safari.repository'
import { PrismaLaporanSafariRepository } from '@/modules/safari/infrastructure/prisma-laporan-safari.repository'
import {
  getBerandaDelegasiJurnal,
  getBerandaDelegasiProfil,
  getBerandaPanitiaLaporan,
  getBerandaPanitiaRingkasan,
  type BerandaActor,
} from '@/modules/safari/application/get-beranda'

const jurnalRepo = new PrismaJurnalSafariRepository()
const delegasiRepo = new PrismaDelegasiRepository()
const laporanRepo = new PrismaLaporanSafariRepository()

export const getBerandaDelegasiProfilPage = cache(async (actor: BerandaActor) =>
  getBerandaDelegasiProfil(jurnalRepo, delegasiRepo, actor),
)

export const getBerandaDelegasiJurnalPage = cache(async (actor: BerandaActor) =>
  getBerandaDelegasiJurnal(jurnalRepo, actor),
)

export const getBerandaPanitiaRingkasanPage = cache(async (actor: BerandaActor) =>
  getBerandaPanitiaRingkasan(jurnalRepo, delegasiRepo, actor),
)

export const getBerandaPanitiaLaporanPage = cache(async (actor: BerandaActor) =>
  getBerandaPanitiaLaporan(jurnalRepo, laporanRepo, actor),
)

import { listPanitiaSafariDaerah } from '@/modules/safari/presentation/queries/list-panitia-safari-daerah.query'
import { getBerandaAdminSafari, getBerandaWilayah } from '@/modules/safari/application/get-beranda'

async function panitiaScope(actor: BerandaActor) {
  const rows = await listPanitiaSafariDaerah(actor, { status: 'aktif' })
  return rows.map((r) => ({ id: r.id, label: `${r.kodeIndeks} — ${r.nama}` }))
}

export const getBerandaWilayahPage = cache(async (actor: BerandaActor) =>
  getBerandaWilayah(jurnalRepo, laporanRepo, await panitiaScope(actor)),
)

export const getBerandaAdminSafariPage = cache(async (actor: BerandaActor) =>
  getBerandaAdminSafari(jurnalRepo, delegasiRepo, laporanRepo, await panitiaScope(actor)),
)
