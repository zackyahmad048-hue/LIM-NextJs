'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { createAuditLog } from '@/modules/audit/application/audit-operations'
import { getModuleActionsForRole, getModuleScopeForRole } from '../../domain/matrix'
import {
  AKSI_DIKENAL,
  FLOW_KATALOG,
  MODUL_DIKENAL,
  ROLE_DIKENAL,
  simpanFlowSchema,
  simpanMatrixSchema,
} from '../../domain/pengaturan.schema'
import {
  hapusFlowPengaturan,
  hapusMatrixPengaturan,
  muatSemuaPengaturan,
  simpanFlowPengaturan,
  simpanMatrixPengaturan,
} from '../../application/matrix-pengaturan'
import type { PermissionAction } from '../../domain/permissions'
import type { LIMSession } from '@/types/auth'

// Setelan matrix/flow hanya boleh diubah Owner; halaman ini sendiri juga khusus Owner.
async function sesiOwner(): Promise<LIMSession> {
  const session = (await getSession()) as LIMSession | null
  if (!session || session.user.role !== 'OWNER') {
    throw new Error('Hanya Owner yang boleh mengubah setelan matrix dan flow.')
  }
  return session
}

async function catat(sessionUserId: string, action: string, entity: string, metadata: Record<string, unknown>) {
  try {
    await createAuditLog({ userId: sessionUserId, action, entity, entityId: entity, metadata: JSON.stringify(metadata) })
  } catch {
    // Audit best-effort seperti guard: kegagalan tulis audit tidak membatalkan setelan yang sudah tersimpan.
  }
}

function aksiTerpilih(formData: FormData, role: string) {
  const terpilih = formData.getAll(`aksi:${role}`).map(String)
  return AKSI_DIKENAL.filter((aksi) => terpilih.includes(aksi))
}

function sebagaiAksi(value: unknown): PermissionAction[] {
  return Array.isArray(value) ? value.filter((v): v is PermissionAction => typeof v === 'string') : []
}

function aksiSama(a: PermissionAction[], b: PermissionAction[]): boolean {
  return [...a].sort().join(',') === [...b].sort().join(',')
}

export async function simpanMatrixAction(formData: FormData): Promise<void> {
  const session = await sesiOwner()
  const modulDikenal = MODUL_DIKENAL.find((m) => m === String(formData.get('modul') ?? ''))
  if (!modulDikenal) throw new Error('Modul tidak dikenal.')

  if (String(formData.get('intent') ?? 'simpan') === 'reset') {
    await hapusMatrixPengaturan(modulDikenal)
    await catat(session.user.id, 'MATRIX_DIPERBARUI', modulDikenal, { modul: modulDikenal, reset: true })
    revalidatePath('/dashboard/matrix')
    return
  }

  // Validasi dan bandingkan dulu; hanya role yang berubah dari keadaan efektif
  // yang ditulis, supaya perubahan kode mendatang tidak tertutup snapshot basi.
  const { matrix: barisAda } = await muatSemuaPengaturan()
  const adaMap = new Map(barisAda.filter((r) => r.modul === modulDikenal).map((r) => [r.role, r]))

  const rencana: { hapusRole?: string; input?: (typeof simpanMatrixSchema)['_output'] }[] = []
  for (const role of ROLE_DIKENAL) {
    const aktif = formData.get(`aktif:${role}`) === 'on'
    const aksi = aksiTerpilih(formData, role)
    const rowAda = adaMap.get(role)

    if (aktif && aksi.length === 0) {
      if (rowAda) rencana.push({ hapusRole: role })
      continue
    }

    const parsed = simpanMatrixSchema.safeParse({
      modul: modulDikenal,
      role,
      // Baris nonaktif disimpan sebagai penanda cabut total; aksi placeholder hanya agar lolos skema.
      aksi: aktif ? aksi : ['read'],
      cakupan: String(formData.get(`cakupan:${role}`) ?? 'global'),
      aktif,
    })
    if (!parsed.success) {
      throw new Error(`Setelan ${role} tidak valid: ${parsed.error.issues[0]?.message ?? 'isi tidak valid'}`)
    }

    const aksiSaatIni = rowAda ? (rowAda.aktif ? sebagaiAksi(rowAda.aksi) : []) : getModuleActionsForRole(role, modulDikenal)
    const cakupanSaatIni = rowAda ? rowAda.cakupan : (getModuleScopeForRole(role, modulDikenal) ?? 'global')
    const aktifSaatIni = rowAda ? rowAda.aktif : true
    const sama =
      parsed.data.aktif === aktifSaatIni &&
      parsed.data.cakupan === cakupanSaatIni &&
      (!parsed.data.aktif || aksiSama(parsed.data.aksi, aksiSaatIni))
    if (!sama) rencana.push({ input: parsed.data })
  }

  for (const item of rencana) {
    if (item.hapusRole) {
      await hapusMatrixPengaturan(modulDikenal, item.hapusRole)
    } else if (item.input) {
      await simpanMatrixPengaturan(item.input, session.user.id)
    }
  }

  if (rencana.length > 0) {
    await catat(session.user.id, 'MATRIX_DIPERBARUI', modulDikenal, { modul: modulDikenal, reset: false, jumlahPerubahan: rencana.length })
  }
  revalidatePath('/dashboard/matrix')
}

export async function simpanFlowAction(formData: FormData): Promise<void> {
  const session = await sesiOwner()
  const katalog = FLOW_KATALOG.find(
    (entry) => entry.modul === String(formData.get('modul') ?? '') && entry.tahap === String(formData.get('tahap') ?? '')
  )
  if (!katalog) throw new Error('Tahap flow tidak dikenal.')

  if (String(formData.get('intent') ?? 'simpan') === 'reset') {
    await hapusFlowPengaturan(katalog.modul, katalog.tahap)
    await catat(session.user.id, 'FLOW_DIPERUBAH', katalog.modul, { modul: katalog.modul, tahap: katalog.tahap, reset: true })
    revalidatePath('/dashboard/matrix')
    return
  }

  const { flow: barisAda } = await muatSemuaPengaturan()
  const adaMap = new Map(
    barisAda.filter((r) => r.modul === katalog.modul && r.tahap === katalog.tahap).map((r) => [r.role, r])
  )

  const rencana: { hapusRole?: string; input?: (typeof simpanFlowSchema)['_output'] }[] = []
  for (const role of ROLE_DIKENAL) {
    const aktif = formData.get(`aktif:${role}`) === 'on'
    const aksi = aksiTerpilih(formData, role)
    const rowAda = adaMap.get(role)

    if (aktif && aksi.length === 0) {
      if (rowAda) rencana.push({ hapusRole: role })
      continue
    }

    const parsed = simpanFlowSchema.safeParse({
      modul: katalog.modul,
      tahap: katalog.tahap,
      role,
      aksi: aktif ? aksi : ['read'],
      aktif,
    })
    if (!parsed.success) {
      throw new Error(`Setelan flow ${role} tidak valid: ${parsed.error.issues[0]?.message ?? 'isi tidak valid'}`)
    }

    const aksiSaatIni = rowAda ? (rowAda.aktif ? sebagaiAksi(rowAda.aksi) : []) : getModuleActionsForRole(role, katalog.modul)
    const aktifSaatIni = rowAda ? rowAda.aktif : true
    const sama = parsed.data.aktif === aktifSaatIni && (!parsed.data.aktif || aksiSama(parsed.data.aksi, aksiSaatIni))
    if (!sama) rencana.push({ input: parsed.data })
  }

  for (const item of rencana) {
    if (item.hapusRole) {
      await hapusFlowPengaturan(katalog.modul, katalog.tahap, item.hapusRole)
    } else if (item.input) {
      await simpanFlowPengaturan(item.input, session.user.id)
    }
  }

  if (rencana.length > 0) {
    await catat(session.user.id, 'FLOW_DIPERUBAH', katalog.modul, { modul: katalog.modul, tahap: katalog.tahap, reset: false, jumlahPerubahan: rencana.length })
  }
  revalidatePath('/dashboard/matrix')
}
