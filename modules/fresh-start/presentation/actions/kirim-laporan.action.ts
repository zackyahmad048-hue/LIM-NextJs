'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { NomorLaporan } from '@/modules/fresh-start/domain/laporan.schema'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'
import { catatAudit } from '@/modules/fresh-start/application/audit-service'
import { panitiaYangBolehDiisi } from '@/modules/fresh-start/application/panitia-akses'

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

export async function kirimLaporanAction(
  nomor: NomorLaporan,
  panitiaSafariDaerahId: string,
  periode: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _prev: LaporanFormState,
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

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
      update: (args: { where: { id: string }; data: { status: 'DIKIRIM' } }) => Promise<void>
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
    if (record.status !== 'DRAFT') {
      return { ok: false, message: `Laporan sudah berstatus ${record.status}; hanya DRAFT yang bisa dikirim.` }
    }

    const boleh = await panitiaYangBolehDiisi(session.user.role, session.user.email, record.panitiaSafariDaerahId ?? '', db)
    if (!boleh) {
      await catatAudit({
        action: 'ACCESS_DENIED',
        actorEmail: session.user.email,
        entity: 'Laporan',
        entityId: record.id,
        metadata: { nomor },
      }, db)
      return { ok: false, message: 'Akun Anda hanya boleh mengubah laporan Panitia Safari Daerahnya sendiri.' }
    }

    try {
      await model.update({
        where: { id: record.id },
        data: { status: 'DIKIRIM' },
      })
      await catatAudit({
        action: 'LAPORAN_DIKIRIM',
        actorEmail: session.user.email,
        entity: 'Laporan',
        entityId: record.id,
        metadata: { nomor, periode, panitiaSafariDaerahId },
      }, db)
      revalidatePath(`/dashboard/fresh/laporan/${nomor}`)
      return { ok: true, message: 'Laporan berhasil dikirim.' }
    } catch {
      return { ok: false, message: 'Gagal mengirim laporan. Periksa koneksi DB dev.' }
    }
  })
}
