'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { jurnalSchema, jurnalDariFormData, delegasiBaruSchema } from '@/modules/fresh-start/domain/jurnal.schema'
import { upsertJurnal, createDelegasi } from '@/modules/fresh-start/application/jurnal-service'
import { panitiaYangBolehDiisi } from '@/modules/fresh-start/application/panitia-akses'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

export async function upsertJurnalAction(
  _prev: LaporanFormState,
  formData: FormData
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const raw = Object.fromEntries(formData)
  const validasi = jurnalSchema.safeParse(jurnalDariFormData(raw))
  if (!validasi.success) {
    return { ok: false, message: 'Periksa kembali isian jurnal.', errors: validasi.error.flatten().fieldErrors }
  }

  try {
    await runWithFreshActor({ email: session.user.email, role: session.user.role }, (db) =>
      upsertJurnal(validasi.data, db),
    )
    revalidatePath(`/dashboard/fresh/jurnal`)
    return { ok: true, message: 'Jurnal tersimpan.' }
  } catch {
    return { ok: false, message: 'Gagal menyimpan jurnal. Periksa koneksi DB dev.' }
  }
}

export async function tambahDelegasiAction(
  _prev: LaporanFormState,
  formData: FormData
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const validasi = delegasiBaruSchema.safeParse(Object.fromEntries(formData))
  if (!validasi.success) {
    return { ok: false, message: 'Periksa kembali isian delegasi.', errors: validasi.error.flatten().fieldErrors }
  }

  try {
    return await runWithFreshActor({ email: session.user.email, role: session.user.role }, async (db) => {
      const boleh = await panitiaYangBolehDiisi(
        session.user.role,
        session.user.email,
        validasi.data.panitiaSafariDaerahId,
        db,
      )
      if (!boleh) {
        return { ok: false, message: 'Akun Anda hanya boleh menambah delegasi Panitia Safari Daerahnya sendiri.' }
      }
      await createDelegasi(validasi.data, db)
      revalidatePath('/dashboard/fresh/jurnal')
      return { ok: true, message: 'Delegasi tersimpan.' }
    })
  } catch {
    return { ok: false, message: 'Gagal menyimpan delegasi. Periksa koneksi DB dev.' }
  }
}