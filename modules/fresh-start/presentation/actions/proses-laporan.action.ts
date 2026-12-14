'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { NomorLaporan } from '@/modules/fresh-start/domain/laporan.schema'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'
import { catatAudit } from '@/modules/fresh-start/application/audit-service'
import { bisaIsiPanitiaManaPun } from '@/modules/fresh-start/application/panitia-akses'
import { muatFlow } from '@/modules/authorization/application/matrix-pengaturan'

type LaporanRecord = {
  id: string
  status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'
  panitiaSafariDaerahId: string | null
}

type LaporanSelect = {
  id: true
  status: true
  panitiaSafariDaerahId: true
}

export async function prosesLaporanAction(
  nomor: NomorLaporan,
  panitiaSafariDaerahId: string,
  periode: string,
  action: 'TERIMA' | 'TOLAK',
  _prev: LaporanFormState,
  catatan?: string,
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const boleh = await bisaIsiPanitiaManaPun(session.user.role)
  if (!boleh) {
    return { ok: false, message: 'Hanya role pengelola yang bisa memproses laporan.' }
  }

  const flow = await muatFlow('safari', 'laporan-dikirim', session.user.role)
  if (flow.diatur && (!flow.aktif || !flow.aksi.includes('approve'))) {
    return { ok: false, message: 'Anda tidak memiliki izin memproses laporan pada tahap ini.' }
  }

  return runWithFreshActor({ email: session.user.email, role: session.user.role }, async (db) => {
    const LAPORAN_MODELS = {
      1: db.laporanSafariI,
      2: db.laporanSafariII,
      3: db.laporanSafariIII,
      4: db.laporanSafariIV,
      5: db.laporanSafariV,
    }

    const model = LAPORAN_MODELS[nomor] as unknown as {
      findFirst: (args: {
        where: { panitiaSafariDaerahId: string; periode: string }
        select: LaporanSelect
      }) => Promise<LaporanRecord | null>
      update: (args: {
        where: { id: string }
        data: { status: 'DITERIMA' | 'DITOLAK'; catatanPenerimaan?: string }
      }) => Promise<void>
    }

    // Kunci unik laporan adalah (panitia, periode) — periode saja bisa milik panitia lain.
    const record = await model.findFirst({
      where: { panitiaSafariDaerahId, periode },
      select: {
        id: true,
        status: true,
        panitiaSafariDaerahId: true,
      },
    })

    if (!record) {
      return { ok: false, message: 'Laporan tidak ditemukan.' }
    }
    if (record.status !== 'DIKIRIM') {
      return { ok: false, message: `Laporan berstatus ${record.status}; hanya DIKIRIM yang bisa diproses.` }
    }

    try {
      await model.update({
        where: { id: record.id },
        data: {
          status: action === 'TERIMA' ? 'DITERIMA' : 'DITOLAK',
          catatanPenerimaan: catatan,
        },
      })
      await catatAudit({
        action: action === 'TERIMA' ? 'LAPORAN_DITERIMA' : 'LAPORAN_DITOLAK',
        actorEmail: session.user.email,
        entity: 'Laporan',
        entityId: record.id,
        metadata: { nomor, periode, panitiaSafariDaerahId, catatan },
      }, db)
      revalidatePath(`/dashboard/fresh/laporan/${nomor}`)
      return { ok: true, message: `Laporan berhasil ${action === 'TERIMA' ? 'diterima' : 'ditolak'}.` }
    } catch {
      return { ok: false, message: 'Gagal memproses laporan. Periksa koneksi DB dev.' }
    }
  })
}
