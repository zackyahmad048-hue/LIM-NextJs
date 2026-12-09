'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { NomorLaporan } from '@/modules/fresh-start/domain/laporan.schema'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'
import { catatAudit } from '@/modules/fresh-start/application/audit-service'
import { bisaIsiPanitiaManaPun } from '@/modules/fresh-start/application/panitia-akses'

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

  const LAPORAN_MODELS = {
    1: freshPrisma.laporanSafariI,
    2: freshPrisma.laporanSafariII,
    3: freshPrisma.laporanSafariIII,
    4: freshPrisma.laporanSafariIV,
    5: freshPrisma.laporanSafariV,
  }

  const model = LAPORAN_MODELS[nomor] as unknown as {
    findMany: (args: {
      where: { periode: string }
      select: LaporanSelect
      take: number
    }) => Promise<LaporanRecord[]>
    update: (args: {
      where: { id: string }
      data: { status: 'DITERIMA' | 'DITOLAK'; catatanPenerimaan?: string }
    }) => Promise<void>
  }

  const laporan = await model.findMany({
    where: { periode },
    select: {
      id: true,
      status: true,
      panitiaSafariDaerahId: true,
    },
    take: 1,
  })

  if (!laporan[0]) {
    return { ok: false, message: 'Laporan tidak ditemukan.' }
  }
  const record = laporan[0]

  try {
    await model.update({
      where: { id: record.id },
      data: {
        status: action as 'DITERIMA' | 'DITOLAK',
        catatanPenerimaan: catatan,
      },
    })
    await catatAudit({
      action: action === 'TERIMA' ? 'LAPORAN_DITERIMA' : 'LAPORAN_DITOLAK',
      actorEmail: session.user.email,
      entity: 'Laporan',
      entityId: record.id,
      metadata: { nomor, periode, catatan },
    })
    revalidatePath(`/dashboard/fresh/laporan/${nomor}`)
    return { ok: true, message: `Laporan berhasil ${action === 'TERIMA' ? 'diterima' : 'ditolak'}.` }
  } catch {
    return { ok: false, message: 'Gagal memproses laporan. Periksa koneksi DB dev.' }
  }
}