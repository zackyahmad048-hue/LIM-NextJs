'use server'

import { getSession } from '@/lib/auth'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'
import { listJurnalDelegasi, type JurnalRingkasanItem } from '@/modules/fresh-start/application/jurnal-service'
import { listLaporanPerPanitia, type LaporanRingkasanItem } from '@/modules/fresh-start/application/laporan-service'

const ROLE_PENGELOLA = new Set(['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI'])

// Data dialog diambil saat dibuka (bukan semua dimuat di props halaman).
export async function ambilJurnalDelegasiAction(
  delegasiId: string,
): Promise<{ ok: boolean; message: string; items: JurnalRingkasanItem[] }> {
  const session = await getSession()
  if (!session || !ROLE_PENGELOLA.has(session.user.role)) {
    return { ok: false, message: 'Hanya pengelola yang bisa melihat jurnal delegasi.', items: [] }
  }
  try {
    const items = await runWithFreshActor(
      { email: session.user.email, role: session.user.role },
      (db) => listJurnalDelegasi(delegasiId, db),
    )
    return { ok: true, message: '', items }
  } catch {
    return { ok: false, message: 'Gagal memuat jurnal. Periksa koneksi DB.', items: [] }
  }
}

export async function ambilLaporanPanitiaAction(
  panitiaSafariDaerahId: string,
): Promise<{ ok: boolean; message: string; items: LaporanRingkasanItem[] }> {
  const session = await getSession()
  if (!session || !ROLE_PENGELOLA.has(session.user.role)) {
    return { ok: false, message: 'Hanya pengelola yang bisa melihat laporan kepanitiaan.', items: [] }
  }
  try {
    const items = await runWithFreshActor(
      { email: session.user.email, role: session.user.role },
      (db) => listLaporanPerPanitia(panitiaSafariDaerahId, db),
    )
    return { ok: true, message: '', items }
  } catch {
    return { ok: false, message: 'Gagal memuat laporan. Periksa koneksi DB.', items: [] }
  }
}
