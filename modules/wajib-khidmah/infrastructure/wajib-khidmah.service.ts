import { Prisma, type Role, type StatusHonor, type StatusAbsensi } from '@/generated/client'
import { randomUUID } from 'node:crypto'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { ApiError } from '@/lib/api/errors'
import { createUserAccount, UserError } from '@/modules/authentication/application/create-user'
import type { AuthzSubject } from '@/modules/authorization/domain/permissions'
import { getWkActionsForRole } from '@/modules/authorization/domain/matrix'
import { buildRiwayatReview } from '@/modules/wajib-khidmah/domain/permohonan-review.rules'
import type { ReviewPermohonanInput } from '@/modules/wajib-khidmah/domain/permohonan-review.schema'
import type { SubmitPermohonanGuruBantuInput } from '@/modules/wajib-khidmah/domain/permohonan-guru-bantu.schema'
import type { CreatePenugasanInput } from '@/modules/wajib-khidmah/domain/penugasan.schema'
import type { UpdateJadwalTahunAjaranInput } from '@/modules/wajib-khidmah/domain/tahun-ajaran.schema'

export type WkActor = AuthzSubject & { ipAddress?: string; name?: string }

function assertCan(subject: AuthzSubject, action: 'read' | 'create' | 'update' | 'delete' | 'review' | 'approve') {
  const allowed = getWkActionsForRole(subject.role)
  if (!allowed.includes(action)) throw new ApiError('FORBIDDEN', 'Anda tidak memiliki izin untuk aksi ini', 403)
}

// shortcut: scoping berbasis relasi user pada penugasan/lembaga; PW/PC dibatasi ke penugasan yang mereka pegang mandat pengawasnya.
async function penugasanScope(subject: AuthzSubject): Promise<Prisma.PenugasanWhereInput> {
  if (subject.role === 'OWNER' || subject.role === 'TIM_WAJIB_KHIDMAH') return {}
  if (subject.role === 'PW' || subject.role === 'PC') return { mandatPengawasId: subject.userId }
  if (subject.role === 'GURU_BANTU') {
    const profile = await prisma.guruBantuProfile.findUnique({ where: { userId: subject.userId }, select: { id: true } })
    if (!profile) return { id: '__none__' }
    return { guruBantuId: profile.id }
  }
  if (subject.role === 'LEMBAGA_EKSTERNAL') {
    const lembaga = await prisma.lembaga.findUnique({ where: { userId: subject.userId }, select: { id: true } })
    if (!lembaga) return { id: '__none__' }
    return { lembagaId: lembaga.id }
  }
  return { id: '__none__' }
}

async function laporanScope(subject: AuthzSubject): Promise<Prisma.LaporanMingguanWhereInput> {
  if (subject.role === 'OWNER' || subject.role === 'TIM_WAJIB_KHIDMAH') return {}
  if (subject.role === 'PW' || subject.role === 'PC') return { penugasan: { mandatPengawasId: subject.userId } }
  return { pelaporId: subject.userId }
}

// --- Penugasan (pembuatan oleh pusat setelah seleksi) ---
export async function createPenugasanRecord(input: CreatePenugasanInput, actor: WkActor) {
  assertCan(actor, 'create')
  if (actor.role !== 'OWNER' && actor.role !== 'TIM_WAJIB_KHIDMAH') {
    throw new ApiError('FORBIDDEN', 'Hanya Owner atau Tim Wajib Khidmah yang dapat membuat penugasan', 403)
  }

  const [guruBantu, lembaga] = await Promise.all([
    prisma.guruBantuProfile.findUnique({ where: { id: input.guruBantuId }, select: { id: true } }),
    prisma.lembaga.findUnique({ where: { id: input.lembagaId }, select: { id: true, unitId: true, status: true } }),
  ])
  if (!guruBantu) throw new ApiError('NOT_FOUND', 'Profil guru bantu tidak ditemukan', 404)
  if (!lembaga) throw new ApiError('NOT_FOUND', 'Lembaga tidak ditemukan', 404)
  if (lembaga.status !== 'MITRA_AKTIF') {
    throw new ApiError('CONFLICT', 'Lembaga belum berstatus mitra aktif', 409)
  }

  if (input.mandatPengawasId) {
    const pengawas = await prisma.user.findFirst({
      where: { id: input.mandatPengawasId, deletedAt: null },
      select: { role: true },
    })
    if (!pengawas || (pengawas.role !== 'PW' && pengawas.role !== 'PC')) {
      throw new ApiError('VALIDATION_ERROR', 'Mandat pengawas hanya untuk akun PW atau PC', 422)
    }
  }

  return prisma.$transaction(async (tx) => {
    const created = await tx.penugasan.create({
      data: {
        guruBantuId: input.guruBantuId,
        lembagaId: input.lembagaId,
        dosenPenanggungId: input.dosenPenanggungId,
        unitId: input.unitId ?? lembaga.unitId ?? undefined,
        tanggalMulai: input.tanggalMulai,
        tanggalSeleksi: input.tanggalSeleksi,
        mandatPengawasId: input.mandatPengawasId,
        targetJamaahMingguan: input.targetJamaahMingguan,
        status: 'DIAKTIFKAN',
        createdById: actor.userId,
      },
    })
    await tx.auditLog.create({
      data: {
        userId: actor.userId,
        action: 'PENUGASAN_CREATED',
        entity: 'Penugasan',
        entityId: created.id,
        metadata: {
          guruBantuId: input.guruBantuId,
          lembagaId: input.lembagaId,
          mandatPengawasId: input.mandatPengawasId ?? null,
        },
        ipAddress: actor.ipAddress,
      },
    })
    return created
  })
}

// --- Penugasan ---
export async function listPenugasan(input: {
  page: number
  limit: number
  status?: string
  guruBantuId?: string
  lembagaId?: string
}, actor: WkActor) {
  assertCan(actor, 'read')
  const scope = await penugasanScope(actor)
  const where: Prisma.PenugasanWhereInput = { deletedAt: null, ...scope }
  if (input.status) where.status = input.status as never
  if (input.guruBantuId) where.guruBantuId = input.guruBantuId
  if (input.lembagaId) where.lembagaId = input.lembagaId
  const [items, total] = await Promise.all([
    prisma.penugasan.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.penugasan.count({ where }),
  ])
  return { items, total }
}

export async function getPenugasanById(id: string, actor: WkActor) {
  assertCan(actor, 'read')
  const scope = await penugasanScope(actor)
  const item = await prisma.penugasan.findFirst({ where: { id, deletedAt: null, ...scope } })
  if (!item) throw new ApiError('NOT_FOUND', 'Penugasan tidak ditemukan', 404)
  return item
}

// --- Laporan ---
export async function listLaporan(input: {
  page: number
  limit: number
  penugasanId?: string
  periodeMinggu?: number
  periodeTahun?: number
}, actor: WkActor) {
  assertCan(actor, 'read')
  const scope = await laporanScope(actor)
  const where: Prisma.LaporanMingguanWhereInput = { ...scope }
  if (input.penugasanId) where.penugasanId = input.penugasanId
  if (input.periodeMinggu !== undefined) where.periodeMinggu = input.periodeMinggu
  if (input.periodeTahun !== undefined) where.periodeTahun = input.periodeTahun
  const [items, total] = await Promise.all([
    prisma.laporanMingguan.findMany({
      where,
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      orderBy: { createdAt: 'desc' },
      include: { detailKitab: true },
    }),
    prisma.laporanMingguan.count({ where }),
  ])
  return { items, total }
}

export async function getLaporanById(id: string, actor: WkActor) {
  assertCan(actor, 'read')
  const scope = await laporanScope(actor)
  const item = await prisma.laporanMingguan.findFirst({ where: { id, ...scope }, include: { detailKitab: true } })
  if (!item) throw new ApiError('NOT_FOUND', 'Laporan tidak ditemukan', 404)
  return item
}

function deriveNamaJabatan(actor: WkActor): { namaPengisi: string; jabatanPengisi: string } {
  if (actor.accountType === 'ORGANIZATIONAL') {
    // identity must be server-derived; fallback to role label if no org profile loaded in actor context
    const orgName = actor.organisasiId ?? actor.userId
    return { namaPengisi: actor.name || orgName, jabatanPengisi: actor.role }
  }
  return { namaPengisi: actor.name || actor.userId, jabatanPengisi: actor.role }
}

export async function submitLaporanRecord(input: {
  penugasanId: string
  periodeMinggu: number
  periodeTahun: number
  jumlahHariHadir: number
  keteranganAbsensi?: string
  jumlahJamaahDilakukan: number
  aktivitasMingguan: string
  kendala?: string
  statusHonor: StatusHonor
  detailKitab?: Array<{ fan: string; namaKitab: string; frekuensiPertemuan: number }>
  // client-provided identity ignored for org accounts; accepted for backward compat but overridden server-side
  namaPengisi?: string
  jabatanPengisi?: string
}, actor: WkActor) {
  if (actor.role !== 'GURU_BANTU' && actor.role !== 'LEMBAGA_EKSTERNAL') {
    throw new ApiError('FORBIDDEN', 'Hanya Guru Bantu atau Lembaga Eksternal yang dapat mengirim laporan', 403)
  }

  const penugasan = await prisma.penugasan.findUnique({
    where: { id: input.penugasanId },
    include: { lembaga: true, guruBantu: true },
  })
  if (!penugasan) throw new ApiError('NOT_FOUND', 'Penugasan tidak ditemukan', 404)

  if (penugasan.lembaga.status !== 'MITRA_AKTIF') {
    const msgs: Record<string, string> = { CALON: 'Lembaga masih calon/belum diverifikasi', NON_AKTIF: 'Lembaga tidak aktif' }
    throw new ApiError('CONFLICT', msgs[penugasan.lembaga.status] || 'Lembaga tidak memenuhi syarat', 409)
  }
  if (actor.role === 'GURU_BANTU' && penugasan.guruBantu.userId !== actor.userId) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki akses ke penugasan ini', 403)
  }
  if (actor.role === 'LEMBAGA_EKSTERNAL' && penugasan.lembaga.userId !== actor.userId) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki akses ke penugasan ini', 403)
  }
  if (penugasan.status !== 'DIAKTIFKAN') {
    throw new ApiError('CONFLICT', `Penugasan tidak aktif (status: ${penugasan.status})`, 409)
  }

  const existing = await prisma.laporanMingguan.findFirst({
    where: { penugasanId: input.penugasanId, pelaporId: actor.userId, periodeMinggu: input.periodeMinggu, periodeTahun: input.periodeTahun },
  })
  if (existing) {
    throw new ApiError('CONFLICT', `Laporan untuk minggu ${input.periodeMinggu}/${input.periodeTahun} sudah pernah dikirim`, 409)
  }

  const identity = deriveNamaJabatan(actor)
  const namaPengisi = actor.accountType === 'ORGANIZATIONAL' ? identity.namaPengisi : (input.namaPengisi || identity.namaPengisi)
  const jabatanPengisi = actor.accountType === 'ORGANIZATIONAL' ? identity.jabatanPengisi : (input.jabatanPengisi || identity.jabatanPengisi)

  const laporan = await prisma.laporanMingguan.create({
    data: {
      penugasanId: input.penugasanId,
      pelaporId: actor.userId,
      rolePelapor: actor.role as Role,
      namaPengisi,
      jabatanPengisi,
      periodeMinggu: input.periodeMinggu,
      periodeTahun: input.periodeTahun,
      jumlahHariHadir: input.jumlahHariHadir,
      keteranganAbsensi: input.keteranganAbsensi,
      jumlahJamaahDilakukan: input.jumlahJamaahDilakukan,
      aktivitasMingguan: input.aktivitasMingguan,
      kendala: input.kendala,
      statusHonor: input.statusHonor,
      unitId: actor.organisasiId ?? undefined,
      detailKitab: input.detailKitab?.length
        ? { create: input.detailKitab.map((d) => ({ fan: d.fan as never, namaKitab: d.namaKitab, frekuensiPertemuan: d.frekuensiPertemuan })) }
        : undefined,
    },
    include: { detailKitab: true },
  })

  await prisma.auditLog.create({
    data: {
      userId: actor.userId,
      action: 'LAPORAN_MINGGUAN_SUBMITTED',
      entity: 'LaporanMingguan',
      entityId: laporan.id,
      metadata: { penugasanId: input.penugasanId, periode: `${input.periodeMinggu}/${input.periodeTahun}`, rolePelapor: actor.role },
      ipAddress: actor.ipAddress,
    },
  })

  return laporan
}

// --- Absensi Harian ---
export async function submitAbsensiRecord(input: {
  penugasanId: string
  tanggal: Date
  status: StatusAbsensi
  jumlahJamaah?: number | null
  keterangan?: string | null
}, actor: WkActor) {
  if (actor.role !== 'GURU_BANTU' && actor.role !== 'LEMBAGA_EKSTERNAL') {
    throw new ApiError('FORBIDDEN', 'Hanya Guru Bantu atau Lembaga Eksternal yang dapat mengirim absensi', 403)
  }

  const penugasan = await prisma.penugasan.findUnique({
    where: { id: input.penugasanId },
    include: { lembaga: true, guruBantu: true },
  })
  if (!penugasan) throw new ApiError('NOT_FOUND', 'Penugasan tidak ditemukan', 404)

  if (penugasan.lembaga.status !== 'MITRA_AKTIF') {
    throw new ApiError('CONFLICT', 'Lembaga tidak memenuhi syarat', 409)
  }
  if (actor.role === 'GURU_BANTU' && penugasan.guruBantu.userId !== actor.userId) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki akses ke penugasan ini', 403)
  }
  if (actor.role === 'LEMBAGA_EKSTERNAL' && penugasan.lembaga.userId !== actor.userId) {
    throw new ApiError('FORBIDDEN', 'Anda tidak memiliki akses ke penugasan ini', 403)
  }
  if (penugasan.status !== 'DIAKTIFKAN') {
    throw new ApiError('CONFLICT', `Penugasan tidak aktif (status: ${penugasan.status})`, 409)
  }

  const start = new Date(input.tanggal)
  start.setHours(0, 0, 0, 0)
  const end = new Date(input.tanggal)
  end.setHours(23, 59, 59, 999)

  const existing = await prisma.absensiHarian.findFirst({
    where: {
      penugasanId: input.penugasanId,
      userId: actor.userId,
      tanggal: { gte: start, lte: end },
    },
  })

  const absensi = existing
    ? await prisma.absensiHarian.update({
        where: { id: existing.id },
        data: {
          status: input.status,
          jumlahJamaah: input.jumlahJamaah ?? null,
          keterangan: input.keterangan ?? null,
        },
      })
    : await prisma.absensiHarian.create({
        data: {
          penugasanId: input.penugasanId,
          userId: actor.userId,
          tanggal: input.tanggal,
          status: input.status,
          jumlahJamaah: input.jumlahJamaah ?? null,
          keterangan: input.keterangan ?? null,
        },
      })

  await prisma.auditLog.create({
    data: {
      userId: actor.userId,
      action: 'ABSENSI_HARIAN_SUBMITTED',
      entity: 'AbsensiHarian',
      entityId: absensi.id,
      metadata: {
        penugasanId: input.penugasanId,
        tanggal: input.tanggal.toISOString().slice(0, 10),
        status: input.status,
      },
      ipAddress: actor.ipAddress,
    },
  })

  return absensi
}

// --- Evaluasi Kasus ---
export async function createEvaluasiKasusRecord(input: {
  penugasanId: string
  judulMasalah: string
  deskripsi: string
  tingkatKeparahan: string
}, actor: WkActor) {
  assertCan(actor, 'create')
  if (actor.role !== 'OWNER' && actor.role !== 'TIM_WAJIB_KHIDMAH') {
    throw new ApiError('FORBIDDEN', 'Hanya Owner atau Tim Wajib Khidmah yang dapat membuat evaluasi kasus', 403)
  }
  const penugasan = await prisma.penugasan.findFirst({ where: { id: input.penugasanId, deletedAt: null } })
  if (!penugasan) throw new ApiError('NOT_FOUND', 'Penugasan tidak ditemukan', 404)

  const evaluasi = await prisma.$transaction(async (tx) => {
    const created = await tx.evaluasiKasus.create({
      data: {
        penugasanId: input.penugasanId,
        judulMasalah: input.judulMasalah,
        deskripsi: input.deskripsi,
        tingkatKeparahan: input.tingkatKeparahan as never,
        statusMediasi: 'MENUNGGU_PUSAT',
        unitId: penugasan.unitId ?? actor.organisasiId ?? undefined,
      },
    })
    await tx.auditLog.create({
      data: {
        userId: actor.userId,
        action: 'EVALUASI_KASUS_CREATED',
        entity: 'EvaluasiKasus',
        entityId: created.id,
        ipAddress: actor.ipAddress,
      },
    })
    return created
  })
  return evaluasi
}

export async function listEvaluasiKasus(input: { page: number; limit: number; penugasanId?: string }, actor: WkActor) {
  assertCan(actor, 'read')
  const scope = await penugasanScope(actor)
  const where: Prisma.EvaluasiKasusWhereInput = {}
  if (input.penugasanId) where.penugasanId = input.penugasanId
  // enforce penugasan scope for non-global
  if (Object.keys(scope).length > 0) where.penugasan = scope as Prisma.PenugasanWhereInput
  const [items, total] = await Promise.all([
    prisma.evaluasiKasus.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.evaluasiKasus.count({ where }),
  ])
  return { items, total }
}

// --- Evaluasi Induk ---
export async function createEvaluasiIndukRecord(input: {
  penugasanId: string
  lembagaId: string
  catatanEvaluasi: string
  rekomendasi?: string
}, actor: WkActor) {
  assertCan(actor, 'create')
  if (actor.role !== 'OWNER' && actor.role !== 'TIM_WAJIB_KHIDMAH') {
    throw new ApiError('FORBIDDEN', 'Hanya Owner atau Tim Wajib Khidmah yang dapat membuat evaluasi induk', 403)
  }
  const [penugasan, lembaga] = await Promise.all([
    prisma.penugasan.findFirst({ where: { id: input.penugasanId, deletedAt: null } }),
    prisma.lembaga.findUnique({ where: { id: input.lembagaId } }),
  ])
  if (!penugasan) throw new ApiError('NOT_FOUND', 'Penugasan tidak ditemukan', 404)
  if (!lembaga) throw new ApiError('NOT_FOUND', 'Lembaga tidak ditemukan', 404)

  const evaluasi = await prisma.$transaction(async (tx) => {
    const created = await tx.evaluasiInduk.create({
      data: {
        penugasanId: input.penugasanId,
        lembagaId: input.lembagaId,
        evaluatorId: actor.userId,
        initiatedById: actor.userId,
        catatanEvaluasi: input.catatanEvaluasi,
        rekomendasi: input.rekomendasi,
        unitId: penugasan.unitId ?? actor.organisasiId ?? undefined,
      },
    })
    await tx.auditLog.create({
      data: {
        userId: actor.userId,
        action: 'EVALUASI_INDUK_CREATED',
        entity: 'EvaluasiInduk',
        entityId: created.id,
        ipAddress: actor.ipAddress,
      },
    })
    return created
  })
  return evaluasi
}

export async function listEvaluasiInduk(input: { page: number; limit: number; penugasanId?: string }, actor: WkActor) {
  assertCan(actor, 'read')
  const scope = await penugasanScope(actor)
  const where: Prisma.EvaluasiIndukWhereInput = {}
  if (input.penugasanId) where.penugasanId = input.penugasanId
  if (Object.keys(scope).length > 0) where.penugasan = scope as Prisma.PenugasanWhereInput
  const [items, total] = await Promise.all([
    prisma.evaluasiInduk.findMany({ where, skip: (input.page - 1) * input.limit, take: input.limit, orderBy: { createdAt: 'desc' } }),
    prisma.evaluasiInduk.count({ where }),
  ])
  return { items, total }
}

// --- Permohonan Guru Bantu (review) ---
export async function reviewPermohonanRecord(input: ReviewPermohonanInput, actor: WkActor) {
  // Approve dan reject sama-sama keputusan final → butuh izin 'approve', bukan 'review'.
  assertCan(actor, 'approve')

  const permohonan = await prisma.permohonanGuruBantu.findUnique({
    where: { id: input.permohonanId },
    include: { lembaga: true, tahunAjaran: true },
  })
  if (!permohonan) throw new ApiError('NOT_FOUND', 'Permohonan tidak ditemukan', 404)
  if (permohonan.statusPermohonan !== 'DIAJUKAN') {
    throw new ApiError('CONFLICT', 'Permohonan sudah direview', 409)
  }

  const tahunAjaran =
    permohonan.tahunAjaran ??
    (await prisma.tahunAjaran.findFirst({ where: { isActive: true } })) ??
    (await prisma.tahunAjaran.findFirst({ orderBy: { tahunMulai: 'desc' } }))
  if (!tahunAjaran) throw new ApiError('CONFLICT', 'Tahun ajaran belum tersedia', 409)

  const approved = input.action === 'approve'

  // Akun LEMBAGA_EKSTERNAL dibuat saat approve. Password acak tidak pernah dibagikan;
  // pengguna membuat password sendiri lewat tautan reset.
  let lembagaUserId: string | undefined
  let userCreated = false
  if (approved && !permohonan.lembaga?.userId) {
    if (!input.email) throw new ApiError('VALIDATION_ERROR', 'Email lembaga wajib diisi saat menyetujui', 422)
    try {
      const user = await createUserAccount({
        name: permohonan.namaLembagaPendidikan,
        email: input.email,
        password: randomUUID(),
        role: 'LEMBAGA_EKSTERNAL',
        accountType: 'ORGANIZATIONAL',
      })
      lembagaUserId = user.id
      userCreated = true
    } catch (error) {
      if (error instanceof UserError) throw new ApiError('CONFLICT', error.message, 409)
      throw error
    }
    await auth.api.requestPasswordReset({ body: { email: input.email, redirectTo: '/reset-password' } })
  }

  try {
    return await prisma.$transaction(async (tx) => {
    let lembagaId = permohonan.lembagaId

    if (!lembagaId) {
      const lembaga = await tx.lembaga.create({
        data: {
          namaLembaga: permohonan.namaLembagaPendidikan,
          namaPimpinan: permohonan.namaPengasuh,
          alamatLengkap: [
            permohonan.rtRw,
            permohonan.desaKelurahan,
            permohonan.kecamatan,
            permohonan.kabupatenKota,
            permohonan.provinsi,
          ].join(', '),
          provinsi: permohonan.provinsi,
          kabupaten: permohonan.kabupatenKota,
          kategori: 'EKSTERNAL',
          status: approved ? 'MITRA_AKTIF' : 'CALON',
          userId: lembagaUserId,
          catatanKhusus: input.catatan ?? null,
        },
      })
      lembagaId = lembaga.id
    } else if (approved) {
      await tx.lembaga.update({
        where: { id: lembagaId },
        data: { status: 'MITRA_AKTIF', ...(lembagaUserId ? { userId: lembagaUserId } : {}) },
      })
    }

    // Guard status di dalam transaksi: dua reviewer bersamaan tidak boleh memproses ulang.
    const guarded = await tx.permohonanGuruBantu.updateMany({
      where: { id: permohonan.id, statusPermohonan: 'DIAJUKAN' },
      data: {
        lembagaId,
        statusPermohonan: approved ? 'DIAKTIFKAN' : 'DITOLAK',
      },
    })
    if (guarded.count === 0) throw new ApiError('CONFLICT', 'Permohonan sudah direview', 409)
    const updated = await tx.permohonanGuruBantu.findUniqueOrThrow({ where: { id: permohonan.id } })

    const riwayatData = buildRiwayatReview({
      action: input.action,
      permohonanId: permohonan.id,
      jumlahGuruDiminta: permohonan.jumlahGuruDiminta,
      actorId: actor.userId,
      catatan: input.catatan,
    })

    const existing = await tx.riwayatPermohonan.findUnique({
      where: { lembagaId_tahunAjaranId: { lembagaId, tahunAjaranId: tahunAjaran.id } },
    })

    if (!existing) {
      await tx.riwayatPermohonan.create({
        data: { lembagaId, tahunAjaranId: tahunAjaran.id, ...riwayatData },
      })
    } else if (existing.sumber === 'EXCEL_LEGACY') {
      // Keep legacy counts; only link the reviewed permohonan.
      await tx.riwayatPermohonan.update({
        where: { id: existing.id },
        data: { permohonanId: permohonan.id },
      })
    } else {
      await tx.riwayatPermohonan.update({ where: { id: existing.id }, data: riwayatData })
    }

    await tx.auditLog.create({
      data: {
        userId: actor.userId,
        action: approved ? 'PERMOHONAN_APPROVED' : 'PERMOHONAN_REJECTED',
        entity: 'PermohonanGuruBantu',
        entityId: permohonan.id,
        metadata: { lembagaId, catatan: input.catatan ?? null },
        ipAddress: actor.ipAddress,
      },
    })

    return updated
  })
  } catch (error) {
    // Compensasi: jika transaksi gagal setelah user LEMBAGA_EKSTERNAL dibuat,
    // hapus user yatim agar tidak ada akun tanpa lembaga.
    if (userCreated && lembagaUserId) {
      await prisma.user.delete({ where: { id: lembagaUserId } }).catch(() => {})
    }
    throw error
  }
}

// --- Permohonan Guru Bantu (submit publik, tanpa login) ---
export async function createPermohonanGuruBantuRecord(input: SubmitPermohonanGuruBantuInput) {
  const tahunAjaran = await prisma.tahunAjaran.findFirst({ where: { isActive: true } })

  // K5: jadwal pendaftaran per tahun ajaran. Null = belum dibatasi.
  if (tahunAjaran) {
    const now = new Date()
    if (tahunAjaran.tanggalBukaPendaftaran && now < tahunAjaran.tanggalBukaPendaftaran) {
      throw new ApiError('CONFLICT', 'Pendaftaran belum dibuka', 409)
    }
    if (tahunAjaran.tanggalTutupPendaftaran && now > tahunAjaran.tanggalTutupPendaftaran) {
      throw new ApiError('CONFLICT', 'Pendaftaran sudah ditutup', 409)
    }
  }

  return prisma.permohonanGuruBantu.create({
    data: { ...input, tahunAjaranId: tahunAjaran?.id, statusPermohonan: 'DIAJUKAN' },
    select: { id: true, createdAt: true },
  })
}

// --- Tahun Ajaran: jadwal pendaftaran & seleksi (K5) ---
export async function listTahunAjaran(actor: WkActor) {
  assertCan(actor, 'read')
  return prisma.tahunAjaran.findMany({ orderBy: { tahunMulai: 'desc' } })
}

export async function updateJadwalTahunAjaranRecord(input: UpdateJadwalTahunAjaranInput, actor: WkActor) {
  assertCan(actor, 'update')
  if (actor.role !== 'OWNER' && actor.role !== 'TIM_WAJIB_KHIDMAH') {
    throw new ApiError('FORBIDDEN', 'Hanya Owner atau Tim Wajib Khidmah yang dapat mengatur jadwal', 403)
  }

  const existing = await prisma.tahunAjaran.findUnique({ where: { id: input.tahunAjaranId }, select: { id: true } })
  if (!existing) throw new ApiError('NOT_FOUND', 'Tahun ajaran tidak ditemukan', 404)

  return prisma.$transaction(async (tx) => {
    const updated = await tx.tahunAjaran.update({
      where: { id: input.tahunAjaranId },
      data: {
        tanggalBukaPendaftaran: input.tanggalBukaPendaftaran ?? null,
        tanggalTutupPendaftaran: input.tanggalTutupPendaftaran ?? null,
        tanggalSeleksiLembaga: input.tanggalSeleksiLembaga ?? null,
      },
    })
    await tx.auditLog.create({
      data: {
        userId: actor.userId,
        action: 'JADWAL_TAHUN_AJARAN_UPDATED',
        entity: 'TahunAjaran',
        entityId: updated.id,
        metadata: {
          tanggalBukaPendaftaran: updated.tanggalBukaPendaftaran,
          tanggalTutupPendaftaran: updated.tanggalTutupPendaftaran,
          tanggalSeleksiLembaga: updated.tanggalSeleksiLembaga,
        },
        ipAddress: actor.ipAddress,
      },
    })
    return updated
  })
}
