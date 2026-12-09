'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { jurnalSchema, jurnalDariFormData, profilDelegasiSchema } from '@/modules/fresh-start/domain/jurnal.schema'
import { upsertJurnal, createDelegasi, updateProfilDelegasi, findDelegasiById } from '@/modules/fresh-start/application/jurnal-service'
import { panitiaYangBolehDiisi } from '@/modules/fresh-start/application/panitia-akses'
import { runWithFreshActor } from '@/modules/fresh-start/infrastructure/fresh-actor'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

// Satu form sesuai rancangan E-Jurnal: profil delegasi + komplemen jurnal harian.
// delegasiId kosong = delegasi baru (profil wajib lengkap); terisi = profil
// yang tampil di form diperbarui lalu jurnal hari itu disimpan.
export async function upsertJurnalAction(
  _prev: LaporanFormState,
  formData: FormData
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }

  const input = jurnalDariFormData(Object.fromEntries(formData))

  try {
    return await runWithFreshActor({ email: session.user.email, role: session.user.role }, async (db) => {
      let delegasiId = input.delegasiId
      let panitiaSafariDaerahId = input.panitiaSafariDaerahId

      if (delegasiId) {
        const existing = await findDelegasiById(delegasiId, db)
        if (!existing) return { ok: false, message: 'Delegasi tidak ditemukan.' }
        panitiaSafariDaerahId = existing.panitiaSafariDaerahId
      }

      const boleh = await panitiaYangBolehDiisi(
        session.user.role,
        session.user.email,
        panitiaSafariDaerahId,
        db,
      )
      if (!boleh) {
        return { ok: false, message: 'Akun Anda hanya boleh mengisi jurnal Panitia Safari Daerahnya sendiri.' }
      }

      const profilValidasi = profilDelegasiSchema.safeParse({
        ...input.profil,
        panitiaSafariDaerahId,
      })
      if (!profilValidasi.success) {
        return { ok: false, message: 'Periksa kembali profil delegasi.', errors: profilValidasi.error.flatten().fieldErrors }
      }

      // Validasi jurnal dulu (delegasiId asli disuntikkan setelah delegasi dibuat/ditemukan).
      const jurnalValidasi = jurnalSchema.safeParse({
        ...input.jurnal,
        delegasiId: delegasiId || 'baru',
        tanggal: input.tanggal,
      })
      if (!jurnalValidasi.success) {
        return { ok: false, message: 'Periksa kembali isian jurnal.', errors: jurnalValidasi.error.flatten().fieldErrors }
      }

      if (!delegasiId) {
        const delegasi = await createDelegasi(profilValidasi.data, db)
        delegasiId = delegasi.id
      } else {
        await updateProfilDelegasi(delegasiId, profilValidasi.data, db)
      }

      await upsertJurnal({ ...jurnalValidasi.data, delegasiId }, db)
      revalidatePath('/dashboard/fresh/jurnal')
      return { ok: true, message: 'Jurnal tersimpan.' }
    })
  } catch {
    return { ok: false, message: 'Gagal menyimpan jurnal. Periksa koneksi DB dev.' }
  }
}
