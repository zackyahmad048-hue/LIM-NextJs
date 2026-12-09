import { Prisma, type StatusDelegasiSafari, type StatusLaporan5 } from '@/generated/client'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { AuthzSubject } from '@/modules/authorization/domain/permissions'
import { getSafariActionsForRole } from '@/modules/authorization/domain/matrix'
import { validasiTanggalRamadanCepat } from '@/modules/safari/domain/ramadan-validation'
import { getTenantContext } from '@/lib/tenant-context'

export type SafariActor = AuthzSubject & { ipAddress?: string; name?: string }

function assertCan(subject: AuthzSubject, action: 'read' | 'create' | 'update' | 'delete' | 'approve') {
  const allowed = getSafariActionsForRole(subject.role)
  if (!allowed.includes(action)) throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin untuk aksi ini', 403)
}

// Server Actions pass only the session user; the tenant context carries the resolved unit.
function unitIdOf(actor: SafariActor) {
  return actor.organisasiId ?? getTenantContext()?.unitId ?? undefined
}

// Helper: apply wilayah scope for PW/PC/PANITIA roles
// Scope by unit's TitikMukim/TitikDakwah provinsi/kabupaten
async function applyWilayahScope(actor: SafariActor, where: Prisma.TitikMukimWhereInput | Prisma.TitikDakwahWhereInput | Prisma.DelegasiSafariWhereInput | Prisma.JurnalHarianSafariWhereInput | Prisma.LaporanSidakWhereInput | Prisma.MediatorWhereInput | Prisma.BasecampWhereInput) {
  const unitId = unitIdOf(actor)
  if (!['PW', 'PC', 'PANITIA_SAFARI_DAERAH'].includes(actor.role) || !unitId) return

  // Find all TitikMukim/TitikDakwah belonging to this unit to get provinsi/kabupaten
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

  const provinsiList = [...new Set([...mukimWilayah.map(w => w.provinsi), ...dakwahWilayah.map(w => w.provinsi)])]
  const kabupatenList = [...new Set([...mukimWilayah.map(w => w.kabupaten), ...dakwahWilayah.map(w => w.kabupaten)])]

  if (provinsiList.length > 0) {
    (where as Record<string, unknown>).provinsi = { in: provinsiList }
  }
  if (kabupatenList.length > 0) {
    (where as Record<string, unknown>).kabupaten = { in: kabupatenList }
  }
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
  await applyWilayahScope(actor, where)
  const [items, total] = await Promise.all([
    prisma.titikMukim.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.titikMukim.count({ where }),
  ])
  return { items, total }
}

export async function getTitikMukimById(id: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const item = await prisma.titikMukim.findUnique({ where: { id } })
  if (!item) throw new ApiError('NOT_FOUND', 'Titik mukim tidak ditemukan', 404)
  return item
}

export async function createTitikMukimRecord(input: {
  nama: string; alamat: string; provinsi: string; kabupaten: string; kecamatan: string; desa: string; dusun?: string; picNama?: string; picNoHp?: string; kapasitas?: number
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat titik mukim', 403)
  }
  return prisma.titikMukim.create({ data: { ...input, unitId: unitIdOf(actor) } })
}

export async function updateTitikMukimRecord(id: string, input: Partial<{
  nama: string; alamat: string; provinsi: string; kabupaten: string; kecamatan: string; desa: string; dusun?: string; picNama?: string; picNoHp?: string; kapasitas?: number
}>, actor: SafariActor) {
  assertCan(actor, 'update')
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin mengubah titik mukim', 403)
  }
  const existing = await prisma.titikMukim.findUnique({ where: { id } })
  if (!existing) throw new ApiError('NOT_FOUND', 'Titik mukim tidak ditemukan', 404)
  return prisma.titikMukim.update({ where: { id }, data: input })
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
  await applyWilayahScope(actor, where)
  const [items, total] = await Promise.all([
    prisma.titikDakwah.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.titikDakwah.count({ where }),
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
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat titik dakwah', 403)
  }
  return prisma.titikDakwah.create({ data: { ...input, unitId: unitIdOf(actor) } })
}

export async function updateTitikDakwahRecord(id: string, input: Partial<{
  nama: string; alamat: string; provinsi: string; kabupaten: string; kecamatan: string; desa: string; dusun?: string; tipeDakwah?: 'MASJID' | 'MUSHOLA' | 'LANGGAR' | 'LAINNYA'; picNama?: string; picNoHp?: string; titikMukimId?: string
}>, actor: SafariActor) {
  assertCan(actor, 'update')
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin mengubah titik dakwah', 403)
  }
  const existing = await prisma.titikDakwah.findUnique({ where: { id } })
  if (!existing) throw new ApiError('NOT_FOUND', 'Titik dakwah tidak ditemukan', 404)
  return prisma.titikDakwah.update({ where: { id }, data: input })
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
  await applyWilayahScope(actor, where)

  const [items, total] = await Promise.all([
    prisma.delegasiSafari.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.delegasiSafari.count({ where }),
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
  await applyWilayahScope(actor, where)

  const [items, total] = await Promise.all([
    prisma.jurnalHarianSafari.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { tanggal: 'desc' } }),
    prisma.jurnalHarianSafari.count({ where }),
  ])
  return { items, total }
}

export async function createJurnalRecord(input: {
  delegasiId: string; 
  tanggal: string | Date; 
  kegiatan: string; 
  jenisKegiatan: 'KULTUM' | 'MUASAROH' | 'IMAM_TARAWIH' | 'TPQ_MADIN' | 'NGAJI_KUPING' | 'KUPPUR_HAI' | 'ZIARAH' | 'BAKTIF_SOSIAL' | 'KEGIATAN_LAINNYA';
  lokasi: 'TITIK_MUKIM' | 'TITIK_DAKWAH';
  jumlahJamaah?: number; 
  catatan?: string
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (actor.role !== 'DELEGASI_SAFARI_DAERAH') {
    throw new ApiError('FORBIDDEN', 'Hanya delegasi safari yang dapat membuat jurnal', 403)
  }
  const delegasi = await prisma.delegasiSafari.findFirst({ where: { id: input.delegasiId, userId: actor.userId } })
  if (!delegasi) throw new ApiError('FORBIDDEN', 'Anda tidak memiliki akses ke delegasi ini', 403)
  if (delegasi.status !== 'AKTIF') throw new ApiError('CONFLICT', 'Delegasi tidak aktif', 409)
  
  // Validasi tanggal jurnal: harus dalam rentang Ramadan (H-2 s.d. 23 Ramadan)
  const validasiTanggal = validasiTanggalRamadanCepat(new Date(input.tanggal))
  if (!validasiTanggal.valid) {
    throw new ApiError('VALIDATION_ERROR', validasiTanggal.error || 'Tanggal jurnal tidak valid', 422)
  }
  
  return prisma.jurnalHarianSafari.create({
    data: {
      delegasiId: input.delegasiId,
      tanggal: new Date(input.tanggal),
      kegiatan: input.kegiatan,
      jenisKegiatan: input.jenisKegiatan,
      lokasi: input.lokasi,
      jumlahJamaah: input.jumlahJamaah,
      catatan: input.catatan,
    },
  })
}

// ============================================
// APPROVAL JURNAL
// ============================================
export async function approveJurnalRecord(input: {
  delegasiId: string; isApproved: boolean; approverJabatan?: string
}, actor: SafariActor) {
  assertCan(actor, 'approve')
  const allowed: string[] = ['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH']
  if (!allowed.includes(actor.role)) throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin approval jurnal', 403)
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: input.delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)

  const approval = await prisma.$transaction(async (tx) => {
    const created = await tx.approvalJurnal.create({
      data: {
        delegasiId: input.delegasiId,
        approverRole: actor.role,
        approverName: actor.name || actor.userId,
        approverJabatan: input.approverJabatan,
        isApproved: input.isApproved,
        tanggalApproval: input.isApproved ? new Date() : null,
      },
    })
    await tx.auditLog.create({
      data: {
        userId: actor.userId,
        action: input.isApproved ? 'SAFARI_JURNAL_APPROVED' : 'SAFARI_JURNAL_REJECTED',
        entity: 'ApprovalJurnal',
        entityId: created.id,
        metadata: { delegasiId: input.delegasiId },
        ipAddress: actor.ipAddress,
      },
    })
    return created
  })
  return approval
}

// Bulk approve all jurnal for a delegasi by PW/PC after kegiatan usai
export async function bulkApproveJurnalByDelegasi(input: {
  delegasiId: string; isApproved: boolean; approverJabatan?: string
}, actor: SafariActor) {
  assertCan(actor, 'approve')
  const allowed: string[] = ['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC']
  if (!allowed.includes(actor.role)) throw new ApiError('FORBIDDEN', 'Hanya PW/PC yang dapat bulk approve jurnal', 403)

  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: input.delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)

  // Scope check for PW/PC
  if (['PW', 'PC'].includes(actor.role) && actor.organisasiId) {
    const [mukimWilayah, dakwahWilayah] = await Promise.all([
      prisma.titikMukim.findMany({
        where: { unitId: actor.organisasiId },
        select: { provinsi: true, kabupaten: true },
        distinct: ['provinsi', 'kabupaten'],
      }),
      prisma.titikDakwah.findMany({
        where: { unitId: actor.organisasiId },
        select: { provinsi: true, kabupaten: true },
        distinct: ['provinsi', 'kabupaten'],
      }),
    ])
    const provinsiList = [...new Set([...mukimWilayah.map(w => w.provinsi), ...dakwahWilayah.map(w => w.provinsi)])]
    const kabupatenList = [...new Set([...mukimWilayah.map(w => w.kabupaten), ...dakwahWilayah.map(w => w.kabupaten)])]

    const mukim = await prisma.titikMukim.findUnique({ where: { id: delegasi.titikMukimId } })
    if (!mukim || !provinsiList.includes(mukim.provinsi) || !kabupatenList.includes(mukim.kabupaten)) {
      throw new ApiError('FORBIDDEN', 'Delegasi di luar wilayah Anda', 403)
    }
  }

  return prisma.$transaction(async (tx) => {
    // Create single approval record for bulk approval
    const created = await tx.approvalJurnal.create({
      data: {
        delegasiId: input.delegasiId,
        approverRole: actor.role,
        approverName: actor.name || actor.userId,
        approverJabatan: input.approverJabatan,
        isApproved: input.isApproved,
        tanggalApproval: input.isApproved ? new Date() : null,
      },
    })
    await tx.auditLog.create({
      data: {
        userId: actor.userId,
        action: input.isApproved ? 'SAFARI_JURNAL_BULK_APPROVED' : 'SAFARI_JURNAL_BULK_REJECTED',
        entity: 'ApprovalJurnal',
        entityId: created.id,
        metadata: { delegasiId: input.delegasiId, bulk: true },
        ipAddress: actor.ipAddress,
      },
    })
    return created
  })
}

export async function listApprovalByDelegasi(delegasiId: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  return prisma.approvalJurnal.findMany({ where: { delegasiId }, orderBy: { createdAt: 'desc' } })
}

// ============================================
// LAPORAN SIDAK
// ============================================
export async function listLaporanSidak(input: { page: number; limit: number; delegasiId?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.LaporanSidakWhereInput = {}
  if (input.delegasiId) where.delegasiId = input.delegasiId
  if (actor.role === 'DELEGASI_SAFARI_DAERAH') {
    const delegasi = await prisma.delegasiSafari.findFirst({ where: { userId: actor.userId } })
    if (!delegasi) return { items: [], total: 0 }
    where.delegasiId = delegasi.id
  }

  // Scope filtering for PW/PC/PANITIA_SAFARI_DAERAH by wilayah
  await applyWilayahScope(actor, where)

  const [items, total] = await Promise.all([
    prisma.laporanSidak.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.laporanSidak.count({ where }),
  ])
  return { items, total }
}

export async function createLaporanSidakRecord(input: {
  delegasiId: string; tanggalSidak: string | Date; kondisiKegiatan: string; kondisiDelegasi: string; kendala?: string; rekomendasi?: string
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat laporan sidak', 403)
  }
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

export async function listAllApprovalPublic() {
  return prisma.approvalJurnal.findMany({ orderBy: { createdAt: 'desc' }, take: 100 })
}

export async function listAllJurnalByDelegasiPublic(delegasiId: string) {
  return prisma.jurnalHarianSafari.findMany({ where: { delegasiId }, orderBy: { tanggal: 'desc' } })
}

export async function listAllApprovalByDelegasiPublic(delegasiId: string) {
  return prisma.approvalJurnal.findMany({ where: { delegasiId }, orderBy: { createdAt: 'desc' } })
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
  await applyWilayahScope(actor, where)
  const [items, total] = await Promise.all([
    prisma.mediator.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.mediator.count({ where }),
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
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat mediator', 403)
  }
  return prisma.mediator.create({ data: { ...input } })
}

export async function createDelegasiMediatorRecord(input: {
  delegasiId: string; mediatorId: string; tanggal: string | Date; aktivitas?: string
}, actor: SafariActor) {
  assertCan(actor, 'create')
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: input.delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  const mediator = await prisma.mediator.findUnique({ where: { id: input.mediatorId } })
  if (!mediator) throw new ApiError('NOT_FOUND', 'Mediator tidak ditemukan', 404)
  return prisma.delegasiMediator.create({ data: { ...input, tanggal: new Date(input.tanggal) } })
}

export async function listDelegasiMediatorByDelegasi(delegasiId: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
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
  await applyWilayahScope(actor, where)
  const [items, total] = await Promise.all([
    prisma.basecamp.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.basecamp.count({ where }),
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
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: input.delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
  const basecamp = await prisma.basecamp.findUnique({ where: { id: input.basecampId } })
  if (!basecamp) throw new ApiError('NOT_FOUND', 'Basecamp tidak ditemukan', 404)
  return prisma.delegasiBasecamp.create({ data: { ...input, tanggalMasuk: new Date(input.tanggalMasuk), tanggalKeluar: input.tanggalKeluar ? new Date(input.tanggalKeluar) : undefined } })
}

export async function listDelegasiBasecampByDelegasi(delegasiId: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const delegasi = await prisma.delegasiSafari.findUnique({ where: { id: delegasiId } })
  if (!delegasi) throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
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

// ============================================
// LAPORAN 5 (I-V)
// ============================================
export async function listLaporan5(input: { page: number; limit: number; unitId?: string; status?: string }, actor: SafariActor) {
  assertCan(actor, 'read')
  const where: Prisma.Laporan5WhereInput = {}
  if (input.unitId) where.unitId = input.unitId
  if (input.status) where.status = input.status as StatusLaporan5
  const unitId = unitIdOf(actor)
  if (actor.role === 'PANITIA_SAFARI_DAERAH' && unitId) {
    where.unitId = unitId
  }
  const [items, total] = await Promise.all([
    prisma.laporan5.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { nomor: 'asc' } }),
    prisma.laporan5.count({ where }),
  ])
  return { items, total }
}

export async function getLaporan5ById(id: string, actor: SafariActor) {
  assertCan(actor, 'read')
  const item = await prisma.laporan5.findUnique({ where: { id } })
  if (!item) throw new ApiError('NOT_FOUND', 'Laporan 5 tidak ditemukan', 404)
  return item
}

export async function createLaporan5Record(input: {
  unitId?: string; nomor: number; judul: string; isi: string; tanggal: string | Date; status?: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'
}, actor: SafariActor) {
  assertCan(actor, 'create')
  if (!['PANITIA_SAFARI_DAERAH', 'OWNER', 'ADMIN_BIDANG_SAFARI'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin membuat laporan 5', 403)
  }
  const unitId = input.unitId || unitIdOf(actor)
  if (!unitId) throw new ApiError('VALIDATION_ERROR', 'Unit organisasi tidak ditemukan', 422)

  // Check if report number already exists for this unit
  const existing = await prisma.laporan5.findUnique({ where: { unitId_nomor: { unitId, nomor: input.nomor } } })
  if (existing) throw new ApiError('CONFLICT', `Laporan nomor ${input.nomor} sudah ada untuk unit ini`, 409)

  return prisma.laporan5.create({ data: { ...input, unitId, createdById: actor.userId, status: input.status || 'DRAFT', tanggal: new Date(input.tanggal) } })
}

export async function updateLaporan5StatusRecord(input: { id: string; status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK' }, actor: SafariActor) {
  assertCan(actor, 'update')
  if (!['OWNER', 'ADMIN_BIDANG_SAFARI'].includes(actor.role)) {
    throw new ApiError('FORBIDDEN', 'Hanya Pusat yang dapat mengubah status laporan', 403)
  }
  const existing = await prisma.laporan5.findUnique({ where: { id: input.id } })
  if (!existing) throw new ApiError('NOT_FOUND', 'Laporan tidak ditemukan', 404)
  return prisma.laporan5.update({ where: { id: input.id }, data: { status: input.status } })
}

// Public listings
export async function listAllLaporan5Public(filter?: { unitId?: string; status?: string }) {
  const where: Prisma.Laporan5WhereInput = {}
  if (filter?.unitId) where.unitId = filter.unitId
  if (filter?.status) where.status = filter.status as StatusLaporan5
  return prisma.laporan5.findMany({ where, orderBy: { nomor: 'asc' } })
}