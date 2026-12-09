'use server'

import { revalidatePath } from 'next/cache'
import { getSession, authorizePage } from '@/lib/auth'
import { laporanSchemas, type NomorLaporan } from '@/modules/fresh-start/domain/laporan.schema'
import {
  saveLaporan1,
  saveLaporan2,
  saveLaporan3,
  saveLaporan4,
  saveLaporan5,
} from '@/modules/fresh-start/application/laporan-service'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'
import { panitiaYangBolehDiisi } from '@/modules/fresh-start/application/panitia-akses'
import { catatAudit } from '@/modules/fresh-start/application/audit-service'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'

export async function saveLaporanAction(
  nomor: NomorLaporan,
  _prev: LaporanFormState,
  formData: FormData
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const decision = await authorizePage(session, 'safari', 'create')
  if (!decision.allowed) return { ok: false, message: 'Anda tidak memiliki izin untuk mengisi laporan safari.' }

  const raw = Object.fromEntries(formData)
  const validasi = laporanSchemas[nomor].safeParse(raw)
  if (!validasi.success) {
    return { ok: false, message: 'Periksa kembali isian laporan.', errors: validasi.error.flatten().fieldErrors }
  }

  try {
    return await runWithFreshActor({ email: session.user.email, role: session.user.role }, async (db) => {
      const boleh = await panitiaYangBolehDiisi(session.user.role, session.user.email, validasi.data.panitiaSafariDaerahId, db)
      if (!boleh) {
        await catatAudit({
          action: 'ACCESS_DENIED',
          actorEmail: session.user.email,
          entity: 'Laporan',
          entityId: validasi.data.panitiaSafariDaerahId || 'unknown',
          metadata: { nomor },
        }, db)
        return { ok: false, message: 'Akun Anda hanya boleh mengisi laporan Panitia Safari Daerahnya sendiri.' }
      }

      switch (nomor) {
        case 1: await saveLaporan1(laporanSchemas[1].parse(raw), session.user.id, db); break
        case 2: await saveLaporan2(laporanSchemas[2].parse(raw), session.user.id, db); break
        case 3: await saveLaporan3(laporanSchemas[3].parse(raw), session.user.id, db); break
        case 4: await saveLaporan4(laporanSchemas[4].parse(raw), session.user.id, db); break
        case 5: await saveLaporan5(laporanSchemas[5].parse(raw), session.user.id, db); break
      }
      revalidatePath(`/dashboard/fresh/laporan/${nomor}`)
      return { ok: true, message: 'Laporan tersimpan.' }
    })
  } catch {
    return { ok: false, message: 'Gagal menyimpan laporan. Periksa koneksi DB dev.' }
  }
}
