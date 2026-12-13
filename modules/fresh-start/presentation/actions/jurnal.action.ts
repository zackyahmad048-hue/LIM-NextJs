'use server'

import { revalidatePath } from 'next/cache'
import { getSession, authorizePage } from '@/lib/auth'
import { jurnalSchema, jurnalDariFormData, profilDelegasiSchema } from '@/modules/fresh-start/domain/jurnal.schema'
import { upsertJurnal, createDelegasi, findDelegasiById } from '@/modules/fresh-start/application/jurnal-service'
import { resolveDelegasiIdByUserId } from '@/modules/fresh-start/application/akun-service'
import { panitiaYangBolehDiisi } from '@/modules/fresh-start/application/panitia-akses'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

// Komplemen jurnal harian untuk delegasi yang sudah terdaftar (profil
// diisi sekali lewat tambahDelegasiAction, bukan di form ini).
export async function upsertJurnalAction(
  _prev: LaporanFormState,
  formData: FormData
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const decision = await authorizePage(session, 'safari', 'create')
  if (!decision.allowed) return { ok: false, message: 'Anda tidak memiliki izin untuk mengisi jurnal safari.' }

  const input = jurnalDariFormData(Object.fromEntries(formData))

  const jurnalValidasi = jurnalSchema.safeParse({
    ...input.jurnal,
    delegasiId: input.delegasiId,
    tanggal: input.tanggal,
  })
  if (!jurnalValidasi.success) {
    return { ok: false, message: 'Periksa kembali isian jurnal.', errors: jurnalValidasi.error.flatten().fieldErrors }
  }

  try {
    return await runWithFreshActor({ email: session.user.email, role: session.user.role, userId: session.user.id }, async (db) => {
      const delegasi = await findDelegasiById(input.delegasiId, db)
      if (!delegasi) return { ok: false, message: 'Delegasi tidak ditemukan.' }

      if (session.user.role === 'DELEGASI_SAFARI_DAERAH') {
        const delegasiSendiriId = await resolveDelegasiIdByUserId(session.user.id, db)
        if (!delegasiSendiriId) {
          return { ok: false, message: 'Akun delegasi Anda belum terhubung ke profil delegasi. Hubungi pengelola.' }
        }
        if (delegasiSendiriId !== input.delegasiId) {
          return { ok: false, message: 'Anda hanya boleh mengisi jurnal untuk diri sendiri.' }
        }
      }

      const boleh = await panitiaYangBolehDiisi(
        session.user.role,
        session.user.email,
        delegasi.panitiaSafariDaerahId,
        db,
      )
      if (!boleh) {
        return { ok: false, message: 'Akun Anda hanya boleh mengisi jurnal Panitia Safari Daerahnya sendiri.' }
      }

      await upsertJurnal(jurnalValidasi.data, db)
      revalidatePath('/dashboard/fresh/jurnal')
      return { ok: true, message: 'Jurnal tersimpan.' }
    })
  } catch {
    return { ok: false, message: 'Gagal menyimpan jurnal. Periksa koneksi DB dev.' }
  }
}

// Registrasi delegasi: profil lengkap diisi sekali di sini.
export async function tambahDelegasiAction(
  _prev: LaporanFormState,
  formData: FormData
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const decision = await authorizePage(session, 'safari', 'create')
  if (!decision.allowed) return { ok: false, message: 'Anda tidak memiliki izin untuk membuat delegasi.' }

  const validasi = profilDelegasiSchema.safeParse(Object.fromEntries(formData))
  if (!validasi.success) {
    return { ok: false, message: 'Periksa kembali isian delegasi.', errors: validasi.error.flatten().fieldErrors }
  }

  try {
    return await runWithFreshActor({ email: session.user.email, role: session.user.role, userId: session.user.id }, async (db) => {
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
