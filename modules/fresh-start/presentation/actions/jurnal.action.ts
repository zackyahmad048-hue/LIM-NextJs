'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { jurnalSchema } from '@/modules/fresh-start/domain/jurnal.schema'
import { upsertJurnal } from '@/modules/fresh-start/application/jurnal-service'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

export async function upsertJurnalAction(
  _prev: LaporanFormState,
  formData: FormData
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const raw = Object.fromEntries(formData)
  const validasi = jurnalSchema.safeParse(raw)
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