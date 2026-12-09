'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { simpanAkunSchema } from '@/modules/fresh-start/domain/akun.schema'
import { simpanAkun } from '@/modules/fresh-start/application/akun-service'
import { catatAudit } from '@/modules/fresh-start/application/audit-service'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

export async function simpanAkunAction(
  _prev: LaporanFormState,
  formData: FormData
): Promise<LaporanFormState> {
  const session = await getSession()
  if (!session) return { ok: false, message: 'Anda harus masuk terlebih dahulu.' }
  if (session.user.role !== 'OWNER') return { ok: false, message: 'Hanya Owner yang boleh memetakan akun ke panitia.' }

  const validasi = simpanAkunSchema.safeParse(Object.fromEntries(formData))
  if (!validasi.success) {
    return { ok: false, message: 'Periksa kembali isian akun.', errors: validasi.error.flatten().fieldErrors }
  }

  try {
    const akun = await simpanAkun(validasi.data)
    await catatAudit({
      action: 'AKUN_DIPETAKAN',
      actorEmail: session.user.email,
      entity: 'Akun',
      entityId: akun.id,
      metadata: {
        jenisAkun: validasi.data.jenisAkun,
        panitiaSafariDaerahId: validasi.data.panitiaSafariDaerahId,
      },
    })
    revalidatePath('/dashboard/fresh/akun')
    revalidatePath('/dashboard/fresh/laporan')
    return { ok: true, message: 'Akun tersimpan.' }
  } catch {
    return { ok: false, message: 'Gagal menyimpan akun. Periksa koneksi DB dev.' }
  }
}
