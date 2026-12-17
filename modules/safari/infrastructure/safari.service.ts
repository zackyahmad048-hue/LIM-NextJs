import { Prisma, type StatusDelegasiSafari } from '@/generated/client'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { AuthzSubject } from '@/modules/authorization/domain/permissions'
import { getSafariActionsForRole } from '@/modules/authorization/domain/matrix'
import { isPanitiaManager } from '@/modules/authorization/domain/permissions'
import { validasiTanggalRamadanCepat } from '@/modules/safari/domain/ramadan-validation'
import { createDelegasiMediatorSchema } from '@/modules/safari/domain/mediator.schema'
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

// Unit aktor panitia: dari sesi bila ada, jika tidak dari tautan UserPanitia.
async function unitPanitiaAktor(actor: SafariActor): Promise<string | undefined> {
  const direct = unitIdOf(actor)
  if (direct) return direct
  const link = await prisma.userPanitia.findUnique({
    where: { userId: actor.userId },
    select: { panitiaSafariDaerahId: true },
  })
  if (!link) return undefined
  const panitia = await prisma.panitiaSafariDaerah.findUnique({
    where: { id: link.panitiaSafariDaerahId },
    select: { unitId: true },
  })
  return panitia?.unitId ?? undefined
}

// Unit pemilik data untuk aktor non-pengelola (PW/PC dari sesi, panitia dari tautan).
async function unitAktorNonPengelola(actor: SafariActor, pesan: string): Promise<string> {
  const unitId = actor.role === 'PANITIA_SAFARI_DAERAH' ? await unitPanitiaAktor(actor) : unitIdOf(actor)
  if (!unitId) throw new ApiError('FORBIDDEN', pesan, 403)
  return unitId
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
// TITIK MUKIM
// ============================================
export async function listTitikMukim(input: { page: number; limit: number; provinsi?: string; kabupaten?: string; unitId?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.TitikMukimWhereInput = {}
  if (input.provinsi) where.provinsi = { contains: input.provinsi, mode: 'insensitive' }
  if (input.kabupaten) where.kabupaten = { contains: input.kabupaten, mode: 'insensitive' }
  if (input.unitId) where.unitId = input.unitId
  const scopedWhere = await withWilayahScope(actor, where, 'direct')
  const [items, total] = await Promise.all([
    prisma.titikMukim.findMany({ where: scopedWhere, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.titikMukim.count({ where: scopedWhere }),
  ])
  return { items, total }
}

export async function getTitikMukimById(id: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const item = await prisma.titikMukim.findUnique({ where: { id } })
  if (!item) throw new ApiError('NOT_FOUND', 'Titik mukim tidak ditemukan', 404)
  return item
}

// ADR-019 pendukung: pembuat titik = pengelola, PW/PC, panitia (unit dipaksa dari aktor).
// Delegasi hanya memilih titik pada profilnya, tidak membuat data master.
const PEMBUAT_TITIK = ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH']

export async function createTitikMukimRecord(input: {
  nama: string; alamat: string; provinsi: string; kabupaten: string; kecamatan: string; desa: string; dusun?: string; picNama?: string; picNoHp?: string; kapasitas?: number
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!PEMBUAT_TITIK.includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat titik mukim', 403)
  }
  const unitId = isPanitiaManager(actor.role) ? unitIdOf(actor) : await unitAktorNonPengelola(actor, 'Akun tidak terpetakan ke unit')
  return prisma.$transaction(async (tx) => {
    const created = await tx.titikMukim.create({ data: { ...input, unitId } })
    await tx.auditLog.create({
      data: { userId: actor.userId, action: 'TITIK_MUKIM_CREATED', entity: 'TitikMukim', entityId: created.id, metadata: { unitId }, ipAddress: actor.ipAddress },
    })
    return created
  })
}

export async function updateTitikMukimRecord(id: string, input: Partial<{
  nama: string; alamat: string; provinsi: string; kabupaten: string; kecamatan: string; desa: string; dusun?: string; picNama?: string; picNoHp?: string; kapasitas?: number
}>, actor: SafariActor) {
  assertCan(actor, 'update')
  if (!PEMBUAT_TITIK.includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin mengubah titik mukim', 403)
  }
  const existing = await prisma.titikMukim.findUnique({ where: { id } })
  if (!existing) throw new ApiError('NOT_FOUND', 'Titik mukim tidak ditemukan', 404)
  const manager = isPanitiaManager(actor.role)
  const actorUnit = manager ? undefined : await unitAktorNonPengelola(actor, 'Akun tidak terpetakan ke unit')
  if (!manager && existing.unitId !== actorUnit) {
    throw new ApiError('FORBIDDEN', 'Anda hanya dapat mengubah titik mukim unit Anda', 403)
  }
  return prisma.$transaction(async (tx) => {
    const result = await tx.titikMukim.updateMany({
      where: manager ? { id } : { id, unitId: actorUnit },
      data: input,
    })
    if (result.count === 0) throw new ApiError('NOT_FOUND', 'Titik mukim tidak ditemukan', 404)
    await tx.auditLog.create({
      data: { userId: actor.userId, action: 'TITIK_MUKIM_UPDATED', entity: 'TitikMukim', entityId: id, metadata: { unitId: existing.unitId }, ipAddress: actor.ipAddress },
    })
    return tx.titikMukim.findUniqueOrThrow({ where: { id } })
  })
}

// ============================================
// TITIK DAKWAH
// ============================================
export async function listTitikDakwah(input: { page: number; limit: number; provinsi?: string; kabupaten?: string; unitId?: string; titikMukimId?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.TitikDakwahWhereInput = {}
  if (input.provinsi) where.provinsi = { contains: input.provinsi, mode: 'insensitive' }
  if (input.kabupaten) where.kabupaten = { contains: input.kabupaten, mode: 'insensitive' }
  if (input.unitId) where.unitId = input.unitId
  if (input.titikMukimId) where.titikMukimId = input.titikMukimId
  const scopedWhere = await withWilayahScope(actor, where, 'direct')
  const [items, total] = await Promise.all([
    prisma.titikDakwah.findMany({ where: scopedWhere, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.titikDakwah.count({ where: scopedWhere }),
  ])
  return { items, total }
}

export async function getTitikDakwahById(id: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const item = await prisma.titikDakwah.findUnique({ where: { id } })
  if (!item) throw new ApiError('NOT_FOUND', 'Titik dakwah tidak ditemukan', 404)
  return item
}

export async function createTitikDakwahRecord(input: {
  nama: string; alamat: string; provinsi: string; kabupaten: string; kecamatan: string; desa: string; dusun?: string; tipeDakwah?: 'MASJID' | 'MUSHOLA' | 'LANGGAR' | 'LAINNYA'; picNama?: string; picNoHp?: string; titikMukimId?: string
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!PEMBUAT_TITIK.includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat titik dakwah', 403)
  }
  const unitId = isPanitiaManager(actor.role) ? unitIdOf(actor) : await unitAktorNonPengelola(actor, 'Akun tidak terpetakan ke unit')
  return prisma.$transaction(async (tx) => {
    const created = await tx.titikDakwah.create({ data: { ...input, unitId } })
    await tx.auditLog.create({
      data: { userId: actor.userId, action: 'TITIK_DAKWAH_CREATED', entity: 'TitikDakwah', entityId: created.id, metadata: { unitId }, ipAddress: actor.ipAddress },
    })
    return created
  })
}

export async function updateTitikDakwahRecord(id: string, input: Partial<{
  nama: string; alamat: string; provinsi: string; kabupaten: string; kecamatan: string; desa: string; dusun?: string; tipeDakwah?: 'MASJID' | 'MUSHOLA' | 'LANGGAR' | 'LAINNYA'; picNama?: string; picNoHp?: string; titikMukimId?: string
}>, actor: SafariActor) {
  assertCan(actor, 'update')
  if (!PEMBUAT_TITIK.includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin mengubah titik dakwah', 403)
  }
  const existing = await prisma.titikDakwah.findUnique({ where: { id } })
  if (!existing) throw new ApiError('NOT_FOUND', 'Titik dakwah tidak ditemukan', 404)
  const manager = isPanitiaManager(actor.role)
  const actorUnit = manager ? undefined : await unitAktorNonPengelola(actor, 'Akun tidak terpetakan ke unit')
  if (!manager && existing.unitId !== actorUnit) {
    throw new ApiError('FORBIDDEN', 'Anda hanya dapat mengubah titik dakwah unit Anda', 403)
  }
  return prisma.$transaction(async (tx) => {
    const result = await tx.titikDakwah.updateMany({
      where: manager ? { id } : { id, unitId: actorUnit },
      data: input,
    })
    if (result.count === 0) throw new ApiError('NOT_FOUND', 'Titik dakwah tidak ditemukan', 404)
    await tx.auditLog.create({
      data: { userId: actor.userId, action: 'TITIK_DAKWAH_UPDATED', entity: 'TitikDakwah', entityId: id, metadata: { unitId: existing.unitId }, ipAddress: actor.ipAddress },
    })
    return tx.titikDakwah.findUniqueOrThrow({ where: { id } })
  })
}

// ============================================
// DELEGASI
// ============================================
export async function listDelegasi(input: { page: number; limit: number; titikMukimId?: string; titikDakwahId?: string; userId?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.DelegasiSafariWhereInput = {}
  if (input.titikMukimId) where.titikMukimId = input.titikMukimId
  if (input.titikDakwahId) where.titikDakwahId = input.titikDakwahId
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
  titikMukimId: string; titikDakwahId: string; userId: string; namaLengkap: string; noHp: string; asalPondok?: string; kategoriDelegasi?: 'WAJIB' | 'NORMAL' | 'QODLO'; sertifikasiAlQuran?: boolean
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat delegasi', 403)
  }
  const [mukim, dakwah] = await Promise.all([
    prisma.titikMukim.findUnique({ where: { id: input.titikMukimId } }),
    prisma.titikDakwah.findUnique({ where: { id: input.titikDakwahId } }),
  ])
  if (!mukim) throw new ApiError('NOT_FOUND', 'Titik mukim tidak ditemukan', 404)
  if (!dakwah) throw new ApiError('NOT_FOUND', 'Titik dakwah tidak ditemukan', 404)
  
  // Validasi max 2 delegasi per titik mukim
  const countMukim = await prisma.delegasiSafari.count({ where: { titikMukimId: input.titikMukimId } })
  if (countMukim >= 2) throw new ApiError('CONFLICT', 'Maksimal 2 delegasi per titik mukim', 409)
  
  // Validasi max 2 delegasi per titik dakwah
  const countDakwah = await prisma.delegasiSafari.count({ where: { titikDakwahId: input.titikDakwahId } })
  if (countDakwah >= 2) throw new ApiError('CONFLICT', 'Maksimal 2 delegasi per titik dakwah', 409)
  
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
export async function listAllTitikMukimPublic(filter?: { provinsi?: string; kabupaten?: string }) {
  const where: Prisma.TitikMukimWhereInput = {}
  if (filter?.provinsi) where.provinsi = filter.provinsi
  if (filter?.kabupaten) where.kabupaten = filter.kabupaten
  return prisma.titikMukim.findMany({ where, orderBy: { createdAt: 'desc' } })
}

export async function listAllTitikDakwahPublic(filter?: { provinsi?: string; kabupaten?: string; titikMukimId?: string }) {
  const where: Prisma.TitikDakwahWhereInput = {}
  if (filter?.provinsi) where.provinsi = filter.provinsi
  if (filter?.kabupaten) where.kabupaten = filter.kabupaten
  if (filter?.titikMukimId) where.titikMukimId = filter.titikMukimId
  return prisma.titikDakwah.findMany({ where, orderBy: { createdAt: 'desc' } })
}

export async function listAllDelegasiPublic(filter?: { titikMukimId?: string; titikDakwahId?: string; status?: string }) {
  const where: Prisma.DelegasiSafariWhereInput = {}
  if (filter?.titikMukimId) where.titikMukimId = filter.titikMukimId
  if (filter?.titikDakwahId) where.titikDakwahId = filter.titikDakwahId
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

// ============================================
// MEDIATOR
// ============================================
export async function listMediator(input: { page: number; limit: number; provinsi?: string; kabupaten?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.MediatorWhereInput = {}
  if (input.provinsi) where.provinsi = { contains: input.provinsi, mode: 'insensitive' }
  if (input.kabupaten) where.kabupaten = { contains: input.kabupaten, mode: 'insensitive' }
  const scopedWhere = await withWilayahScope(actor, where, 'direct')
  const [items, total] = await Promise.all([
    prisma.mediator.findMany({ where: scopedWhere, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.mediator.count({ where: scopedWhere }),
  ])
  return { items, total }
}

export async function getMediatorById(id: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const item = await prisma.mediator.findUnique({ where: { id } })
  if (!item) throw new ApiError('NOT_FOUND', 'Mediator tidak ditemukan', 404)
  return item
}

export async function createMediatorRecord(input: {
  nama: string; noHp: string; email?: string; alamat?: string; kecamatan: string; kabupaten: string; provinsi: string; peran?: 'PENGHUBUNG' | 'PENGANTAR' | 'PENGELOL'; status?: 'AKTIF' | 'TIDAK_AKTIF'
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat mediator', 403)
  }
  return prisma.$transaction(async (tx) => {
    const created = await tx.mediator.create({ data: { ...input } })
    await tx.auditLog.create({
      data: { userId: actor.userId, action: 'MEDIATOR_CREATED', entity: 'Mediator', entityId: created.id, ipAddress: actor.ipAddress },
    })
    return created
  })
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

export async function createDelegasiMediatorRecord(input: {
  delegasiId: string; mediatorId: string; tanggal: string | Date; aktivitas?: string
}, actor: SafariActor) {
  assertCan(actor, 'create')
  const parsed = createDelegasiMediatorSchema.safeParse(input)
  if (!parsed.success) {
    throw new ApiError('VALIDATION_ERROR', 'Input tidak valid', 422, parsed.error.flatten().fieldErrors)
  }
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: parsed.data.delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  await assertCanManageDelegasiLink(actor, delegasi)
  const mediator = await prisma.mediator.findUnique({ where: { id: parsed.data.mediatorId } })
  if (!mediator) throw new ApiError('NOT_FOUND', 'Mediator tidak ditemukan', 404)
  return prisma.$transaction(async (tx) => {
    const created = await tx.delegasiMediator.create({ data: parsed.data })
    await tx.auditLog.create({
      data: {
        userId: actor.userId, action: 'DELEGASI_MEDIATOR_CREATED', entity: 'DelegasiMediator', entityId: created.id,
        metadata: { delegasiId: parsed.data.delegasiId, mediatorId: parsed.data.mediatorId, panitiaSafariDaerahId: delegasi.panitiaSafariDaerahId },
        ipAddress: actor.ipAddress,
      },
    })
    return created
  })
}

export async function listDelegasiMediatorByDelegasi(delegasiId: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  await assertCanReadDelegasiLink(actor, delegasi)
  return prisma.delegasiMediator.findMany({ where: { delegasiId }, orderBy: { createdAt: 'desc' } })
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
export async function listAllMediatorPublic(filter?: { provinsi?: string; kabupaten?: string }) {
  const where: Prisma.MediatorWhereInput = {}
  if (filter?.provinsi) where.provinsi = filter.provinsi
  if (filter?.kabupaten) where.kabupaten = filter.kabupaten
  return prisma.mediator.findMany({ where, orderBy: { createdAt: 'desc' } })
}

export async function listAllBasecampPublic(filter?: { provinsi?: string; kabupaten?: string }) {
  const where: Prisma.BasecampWhereInput = {}
  if (filter?.provinsi) where.provinsi = filter.provinsi
  if (filter?.kabupaten) where.kabupaten = filter.kabupaten
  return prisma.basecamp.findMany({ where, orderBy: { createdAt: 'desc' } })
}
