import { Prisma, type StatusDelegasiSafari } from '@/generated/client'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { AuthzSubject } from '@/modules/authorization/domain/permissions'
import { getSafariActionsForRole } from '@/modules/authorization/domain/matrix'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { validasiTanggalRamadanCepat } from '@/modules/safari/domain/ramadan-validation'
import { createDelegasiBasecampSchema } from '@/modules/safari/domain/delegasi-basecamp.schema'
import { getTenantContext } from '@/lib/tenant-context'
import { gabungWilayahScope, type WilayahScope, type WilayahScopeKind } from '@/modules/safari/infrastructure/wilayah-scope'

export type SafariActor = AuthzSubject & { ipAddress?: string; name?: string }

function assertCan(subject: AuthzSubject, action: 'read' | 'create' | 'update' | 'delete' | 'approve') {
  const allowed = getSafariActionsForRole(subject.role)
  if (!allowed.includes(action)) throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin untuk aksi ini', 403)
}

// Server Actions pass only the session user; the tenant context carries the resolved unit.
function unitIdOf(actor: SafariActor) {
  return actor.organisasiId ?? getTenantContext()?.unitId ?? undefined
}

// Scope wilayah untuk PW/PC/PANITIA: provinsi/kabupaten dari titik unit-nya.
// Digabung sebagai AND (tidak menimpa filter pemanggil); fail-closed bila
// unit tidak punya titik sama sekali.
const ROLE_WILAYAH = new Set(['PW', 'PC', 'PANITIA_SAFARI_DAERAH'])

async function wilayahScopeOf(actor: SafariActor): Promise<WilayahScope | null> {
  const unitId = unitIdOf(actor)
  if (!ROLE_WILAYAH.has(actor.role) || !unitId) return null

  const [mukimWilayah, dakwahWilayah] = await Promise.all([
    prisma.titikMukim.findMany({
      where: { unitId },
      select: { provinsi: true, kabupaten: true },
      distinct: ['provinsi', 'kabupaten'],
    }),
    prisma.titikDakwah.findMany({
      where: { unitId },
      select: { provinsi: true, kabupaten: true },
      distinct: ['provinsi', 'kabupaten'],
    }),
  ])

  return {
    provinsiList: [...new Set([...mukimWilayah.map(w => w.provinsi), ...dakwahWilayah.map(w => w.provinsi)])],
    kabupatenList: [...new Set([...mukimWilayah.map(w => w.kabupaten), ...dakwahWilayah.map(w => w.kabupaten)])],
  }
}

async function withWilayahScope<T extends object>(actor: SafariActor, where: T, kind: WilayahScopeKind): Promise<T> {
  const scope = await wilayahScopeOf(actor)
  return scope ? gabungWilayahScope(where, scope, kind) : where
}

// ============================================
// DELEGASI
// ============================================
export async function listDelegasi(input: { page: number; limit: number; userId?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.DelegasiSafariWhereInput = {}
  if (input.userId) where.userId = input.userId
  if (actor.role === 'DELEGASI_SAFARI_DAERAH') where.userId = actor.userId

  // Scope filtering for PW/PC/PANITIA_SAFARI_DAERAH by wilayah
  const scopedWhere = await withWilayahScope(actor, where, 'delegasi')

  const [items, total] = await Promise.all([
    prisma.delegasiSafari.findMany({ where: scopedWhere, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.delegasiSafari.count({ where: scopedWhere }),
  ])
  return { items, total }
}

export async function getDelegasiById(id: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const item = await prisma.delegasiSafari.findUnique({ where: { id } })
  if (!item) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  if (actor.role === 'DELEGASI_SAFARI_DAERAH' && item.userId !== actor.userId) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki akses ke delegasi ini', 403)
  }
  return item
}

export async function createDelegasiRecord(input: {
  userId: string; namaLengkap: string; noHp: string; asalPondok?: string; kategoriDelegasi?: 'WAJIB' | 'NORMAL' | 'QODLO'; sertifikasiAlQuran?: boolean; titikMukim?: string; titikDakwah?: string
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat delegasi', 403)
  }
  return prisma.delegasiSafari.create({ data: { ...input, status: 'AKTIF', unitId: unitIdOf(actor) } })
}

// ============================================
// JURNAL
// ============================================
export async function listJurnal(input: { page: number; limit: number; delegasiId?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.JurnalHarianSafariWhereInput = {}
  if (input.delegasiId) where.delegasiId = input.delegasiId
  if (actor.role === 'DELEGASI_SAFARI_DAERAH') {
    const delegasi = await prisma.delegasiSafari.findFirst({ where: { userId: actor.userId } })
    if (!delegasi) return { items: [], total: 0 }
    where.delegasiId = delegasi.id
  }

  // Scope filtering for PW/PC/PANITIA_SAFARI_DAERAH by wilayah
  const scopedWhere = await withWilayahScope(actor, where, 'delegasiRelasi')

  const [items, total] = await Promise.all([
    prisma.jurnalHarianSafari.findMany({ where: scopedWhere, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { tanggal: 'desc' } }),
    prisma.jurnalHarianSafari.count({ where: scopedWhere }),
  ])
  return { items, total }
}

export async function createJurnalRecord(input: {
  delegasiId: string;
  tanggal: string | Date;
  kultumDilaksanakan?: boolean; muasyarohDilaksanakan?: boolean; imamSubuh?: boolean; imamDzuhur?: boolean; imamAshar?: boolean; imamMaghrib?: boolean; imamIsya?: boolean; imamTarawihDilaksanakan?: boolean; mengajarTpqDilaksanakan?: boolean; ngajiKupingDilaksanakan?: boolean; kuliahSubuhDilaksanakan?: boolean; ziarahMakamDilaksanakan?: boolean; baktiSosialDilaksanakan?: boolean; adaKendala?: boolean; kultumIsi?: string; kultumCatatan?: string; muasyarohCatatan?: string; pelajaranTpq?: string; ngajiKupingMateri?: string; kulsubIsi?: string; kulsubCatatan?: string; ziarahCatatan?: string; baktiSosialCatatan?: string; kegiatanPositifLain?: string; kendalaCatatan?: string; catatanUmum?: string; kultumJumlahJamaah?: number; jumlahSantriTpq?: number; kulsubJumlahJamaah?: number
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (actor.role !== 'DELEGASI_SAFARI_DAERAH') {
    throw new ApiError('FORBIDDEN', 'Hanya delegasi safari yang dapat membuat jurnal', 403)
  }
  const delegasi = await prisma.delegasiSafari.findFirst({ where: { id: input.delegasiId, userId: actor.userId } })
  if (!delegasi) throw new ApiError('FORBIDDEN', 'Anda tidak memiliki akses ke delegasi ini', 403)
  if (delegasi.status !== 'AKTIF') throw new ApiError('CONFLICT', 'Delegasi tidak aktif', 409)

  const validasiTanggal = validasiTanggalRamadanCepat(new Date(input.tanggal))
  if (!validasiTanggal.valid) {
    throw new ApiError('VALIDATION_ERROR', validasiTanggal.error || 'Tanggal jurnal tidak valid', 422)
  }

  return prisma.jurnalHarianSafari.create({
    data: {
      delegasiId: input.delegasiId,
      tanggal: new Date(input.tanggal),
      kultumDilaksanakan: input.kultumDilaksanakan ?? false,
      muasyarohDilaksanakan: input.muasyarohDilaksanakan ?? false,
      imamSubuh: input.imamSubuh ?? false,
      imamDzuhur: input.imamDzuhur ?? false,
      imamAshar: input.imamAshar ?? false,
      imamMaghrib: input.imamMaghrib ?? false,
      imamIsya: input.imamIsya ?? false,
      imamTarawihDilaksanakan: input.imamTarawihDilaksanakan ?? false,
      mengajarTpqDilaksanakan: input.mengajarTpqDilaksanakan ?? false,
      ngajiKupingDilaksanakan: input.ngajiKupingDilaksanakan ?? false,
      kuliahSubuhDilaksanakan: input.kuliahSubuhDilaksanakan ?? false,
      ziarahMakamDilaksanakan: input.ziarahMakamDilaksanakan ?? false,
      baktiSosialDilaksanakan: input.baktiSosialDilaksanakan ?? false,
      adaKendala: input.adaKendala ?? false,
      kultumIsi: input.kultumIsi,
      kultumCatatan: input.kultumCatatan,
      muasyarohCatatan: input.muasyarohCatatan,
      pelajaranTpq: input.pelajaranTpq,
      ngajiKupingMateri: input.ngajiKupingMateri,
      kulsubIsi: input.kulsubIsi,
      kulsubCatatan: input.kulsubCatatan,
      ziarahCatatan: input.ziarahCatatan,
      baktiSosialCatatan: input.baktiSosialCatatan,
      kegiatanPositifLain: input.kegiatanPositifLain,
      kendalaCatatan: input.kendalaCatatan,
      catatanUmum: input.catatanUmum,
      kultumJumlahJamaah: input.kultumJumlahJamaah,
      jumlahSantriTpq: input.jumlahSantriTpq,
      kulsubJumlahJamaah: input.kulsubJumlahJamaah,
    },
  })
}

export async function listLaporanSidak(input: { page: number; limit: number; delegasiId?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  // ADR-019 pendukung: sidak hanya dibaca pengelola dan PW/PC dalam cakupan;
  // delegasi dan panitia tidak membaca laporan sidak.
  if (actor.role === 'DELEGASI_SAFARI_DAERAH' || actor.role === 'PANITIA_SAFARI_DAERAH') {
    return { items: [], total: 0 }
  }
  const where: Prisma.LaporanSidakWhereInput = {}
  if (input.delegasiId) where.delegasiId = input.delegasiId

  // Scope filtering for PW/PC by wilayah
  const scopedWhere = await withWilayahScope(actor, where, 'delegasiRelasi')

  const [items, total] = await Promise.all([
    prisma.laporanSidak.findMany({ where: scopedWhere, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.laporanSidak.count({ where: scopedWhere }),
  ])
  return { items, total }
}

export async function createLaporanSidakRecord(input: {
  delegasiId: string; tanggalSidak: string | Date; kondisiKegiatan: string; kondisiDelegasi: string; kendala?: string; rekomendasi?: string
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat laporan sidak', 403)
  }
  // Fetch dalam konteks tenant: delegasi di luar cakupan RLS aktor tampak tidak ada.
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: input.delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)

  const sidak = await prisma.$transaction(async (tx) => {
    const created = await tx.laporanSidak.create({
      data: {
        delegasiId: input.delegasiId,
        penilaiId: actor.userId,
        tanggalSidak: new Date(input.tanggalSidak),
        kondisiKegiatan: input.kondisiKegiatan,
        kondisiDelegasi: input.kondisiDelegasi,
        kendala: input.kendala,
        rekomendasi: input.rekomendasi,
      },
    })
    await tx.auditLog.create({
      data: {
        userId: actor.userId,
        action: 'SAFARI_SIDAK_CREATED',
        entity: 'LaporanSidak',
        entityId: created.id,
        metadata: { delegasiId: input.delegasiId },
        ipAddress: actor.ipAddress,
      },
    })
    return created
  })
  return sidak
}

// avoid unused
void (0 as unknown as StatusDelegasiSafari)

// ============================================
// Public listing functions for presentation layer (no actor scoping)
// ============================================


export async function listAllDelegasiPublic(filter?: { status?: string }) {
  const where: Prisma.DelegasiSafariWhereInput = {}
  if (filter?.status) where.status = filter.status as StatusDelegasiSafari
  return prisma.delegasiSafari.findMany({ where, orderBy: { createdAt: 'desc' } })
}

export async function listAllJurnalPublic() {
  return prisma.jurnalHarianSafari.findMany({ orderBy: { tanggal: 'desc' }, take: 100 })
}

export async function listAllJurnalByDelegasiPublic(delegasiId: string) {
  return prisma.jurnalHarianSafari.findMany({ where: { delegasiId }, orderBy: { tanggal: 'desc' } })
}

export async function listAllLaporanSidakPublic() {
  return prisma.laporanSidak.findMany({ orderBy: { tanggalSidak: 'desc' }, take: 100 })
}

// ADR-019 pendukung: tautan delegasi dikelola pengelola dan panitia pemilik delegasi.
type DelegasiUntukTautan = { id: string; userId: string; panitiaSafariDaerahId: string | null }

async function panitiaPemilikDelegasi(actor: SafariActor, delegasi: DelegasiUntukTautan): Promise<boolean> {
  if (isPanitiaManager(actor.role)) return true
  if (!delegasi.panitiaSafariDaerahId) return false
  const link = await prisma.userPanitia.findUnique({
    where: { userId: actor.userId },
    select: { panitiaSafariDaerahId: true },
  })
  return link?.panitiaSafariDaerahId === delegasi.panitiaSafariDaerahId
}

async function assertCanManageDelegasiLink(actor: SafariActor, delegasi: DelegasiUntukTautan) {
  if (await panitiaPemilikDelegasi(actor, delegasi)) return
  throw new ApiError('FORBIDDEN', 'Anda hanya dapat mengelola tautan delegasi panitia Anda', 403)
}

async function assertCanReadDelegasiLink(actor: SafariActor, delegasi: DelegasiUntukTautan) {
  if (await panitiaPemilikDelegasi(actor, delegasi)) return
  if (actor.role === 'DELEGASI_SAFARI_DAERAH' && delegasi.userId === actor.userId) return
  if (actor.role === 'PW' || actor.role === 'PC' || actor.role === 'PAC') return
  throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin melihat tautan delegasi ini', 403)
}

// ============================================
// BASECAMP
// ============================================
export async function listBasecamp(input: { page: number; limit: number; provinsi?: string; kabupaten?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.BasecampWhereInput = {}
  if (input.provinsi) where.provinsi = { contains: input.provinsi, mode: 'insensitive' }
  if (input.kabupaten) where.kabupaten = { contains: input.kabupaten, mode: 'insensitive' }
  const scopedWhere = await withWilayahScope(actor, where, 'direct')
  const [items, total] = await Promise.all([
    prisma.basecamp.findMany({ where: scopedWhere, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.basecamp.count({ where: scopedWhere }),
  ])
  return { items, total }
}

export async function getBasecampById(id: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const item = await prisma.basecamp.findUnique({ where: { id } })
  if (!item) throw new ApiError('NOT_FOUND', 'Basecamp tidak ditemukan', 404)
  return item
}

export async function createBasecampRecord(input: {
  nama: string; alamat: string; provinsi: string; kabupaten: string; kecamatan: string; dusun?: string; kapasitas?: number; penanggungJawab?: string; noHp?: string; status?: 'AKTIF' | 'TIDAK_AKTIF' | 'DISELESAI'
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat basecamp', 403)
  }
  return prisma.basecamp.create({ data: { ...input } })
}

export async function createDelegasiBasecampRecord(input: {
  delegasiId: string; basecampId: string; tanggalMasuk: string | Date; tanggalKeluar?: string | Date; keterangan?: string
}, actor: SafariActor) {
  assertCan(actor, 'create')
  const parsed = createDelegasiBasecampSchema.safeParse(input)
  if (!parsed.success) {
    throw new ApiError('VALIDATION_ERROR', 'Input tidak valid', 422, parsed.error.flatten().fieldErrors)
  }
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: parsed.data.delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  await assertCanManageDelegasiLink(actor, delegasi)
  const basecamp = await prisma.basecamp.findUnique({ where: { id: parsed.data.basecampId } })
  if (!basecamp) throw new ApiError('NOT_FOUND', 'Basecamp tidak ditemukan', 404)
  return prisma.$transaction(async (tx) => {
    const created = await tx.delegasiBasecamp.create({ data: parsed.data })
    await tx.auditLog.create({
      data: {
        userId: actor.userId, action: 'DELEGASI_BASECAMP_CREATED', entity: 'DelegasiBasecamp', entityId: created.id,
        metadata: { delegasiId: parsed.data.delegasiId, basecampId: parsed.data.basecampId, panitiaSafariDaerahId: delegasi.panitiaSafariDaerahId },
        ipAddress: actor.ipAddress,
      },
    })
    return created
  })
}

export async function listDelegasiBasecampByDelegasi(delegasiId: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  await assertCanReadDelegasiLink(actor, delegasi)
  return prisma.delegasiBasecamp.findMany({ where: { delegasiId }, orderBy: { createdAt: 'desc' } })
}

// Public listings

export async function listAllBasecampPublic(filter?: { provinsi?: string; kabupaten?: string }) {
  const where: Prisma.BasecampWhereInput = {}
  if (filter?.provinsi) where.provinsi = filter.provinsi
  if (filter?.kabupaten) where.kabupaten = filter.kabupaten
  return prisma.basecamp.findMany({ where, orderBy: { createdAt: 'desc' } })
}
