'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { freshPrisma } from '@/modules/fresh-start/infrastructure/fresh-prisma'
import type { NomorLaporan } from '@/modules/fresh-start/domain/laporan.schema'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'
import { catatAudit } from '@/modules/fresh-start/application/audit-service'

type LaporanRecord = {
  id: string
  status: 'DRAFT' | 'DIKIRIM'
  panitiaSafariDaerahId: string | null
}

type LaporanSelect = {
  id: true
  status: true
  panitiaSafariDaerahId: true
}

export async function kirimLaporanAction(
  nomor: NomorLaporan,
  periode: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _prev: LaporanFormState,
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const LAPORAN_MODELS = {
    1: freshPrisma.laporanSafariI,
    2: freshPrisma.laporanSafariII,
    3: freshPrisma.laporanSafariIII,
    4: freshPrisma.laporanSafariIV,
    5: freshPrisma.laporanSafariV,
  }

  const model = LAPORAN_MODELS[nomor] as unknown as {
    findMany: (args: {
      where: { panitiaSafariDaerahId: { not: null }; periode: string }
      select: LaporanSelect
      take: number
    }) => Promise<LaporanRecord[]>
    update: (args: { where: { id: string }; data: { status: 'DIKIRIM' } }) => Promise<void>
  }

  const laporan = await model.findMany({
    where: {
      panitiaSafariDaerahId: { not: null },
      periode,
    },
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

  const { panitiaYangBolehDiisi } = await import('@/modules/fresh-start/application/panitia-akses')
  const boleh = await panitiaYangBolehDiisi(session.user.role, session.user.email, record.panitiaSafariDaerahId ?? '')
  if (!boleh) {
    await catatAudit({
      action: 'ACCESS_DENIED',
      actorEmail: session.user.email,
      entity: 'Laporan',
      entityId: record.id,
      metadata: { nomor },
    })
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
      metadata: { nomor, periode },
    })
    revalidatePath(`/dashboard/fresh/laporan/${nomor}`)
    return { ok: true, message: 'Laporan berhasil dikirim.' }
  } catch {
    return { ok: false, message: 'Gagal mengirim laporan. Periksa koneksi DB dev.' }
  }
}