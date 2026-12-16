import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { DelegasiAuditDraft, DelegasiRepository, CreateDelegasiData, UpdateDelegasiData, CreateJurnalData } from '@/modules/safari/domain/delegasi-safari.repository'

const ENTITY = 'DelegasiSafari'

async function writeAudit(
  client: typeof prisma,
  audit: DelegasiAuditDraft & { entityId: string },
) {
  await client.auditLog.create({
    data: {
      userId: audit.userId,
      action: audit.action,
      entity: ENTITY,
      entityId: audit.entityId,
      metadata: audit.metadata as never,
      ipAddress: audit.ipAddress,
    },
  })
}

export class PrismaDelegasiRepository implements DelegasiRepository {
  async createDelegasi(data: CreateDelegasiData) {
    return prisma.delegasiSafari.create({
      data: {
        titikMukimId: data.titikMukimId,
        titikDakwahId: data.titikDakwahId,
        userId: data.userId,
        namaLengkap: data.namaLengkap,
        noHp: data.noHp,
        asalPondok: data.asalPondok,
        status: 'AKTIF',
        kategoriDelegasi: data.kategoriDelegasi || 'NORMAL',
        sertifikasiAlQuran: data.sertifikasiAlQuran || false,
        panitiaSafariDaerahId: data.panitiaSafariDaerahId,
        unitId: data.unitId,
        createdById: data.createdById,
        asalDaerah: data.asalDaerah,
        jenisPondok: data.jenisPondok,
        himpunanPelajar: data.himpunanPelajar,
        unitPondok: data.unitPondok,
        kamar: data.kamar,
        dusun: data.dusun,
        rtRw: data.rtRw,
        desa: data.desa,
        kecamatan: data.kecamatan,
        kabupatenKota: data.kabupatenKota,
        namaMediator: data.namaMediator,
      },
    })
  }

  async createDelegasiSafari(data: CreateDelegasiData, audit: DelegasiAuditDraft) {
    try {
      const result = await prisma.$transaction(async (tx) => {
      const created = await tx.delegasiSafari.create({
        data: {
          titikMukimId: data.titikMukimId,
          titikDakwahId: data.titikDakwahId,
          userId: data.userId,
          namaLengkap: data.namaLengkap,
          noHp: data.noHp,
          asalPondok: data.asalPondok,
          status: 'AKTIF',
          kategoriDelegasi: data.kategoriDelegasi || 'NORMAL',
          sertifikasiAlQuran: data.sertifikasiAlQuran || false,
          panitiaSafariDaerahId: data.panitiaSafariDaerahId,
          unitId: data.unitId,
          createdById: data.createdById,
          asalDaerah: data.asalDaerah,
          jenisPondok: data.jenisPondok,
          himpunanPelajar: data.himpunanPelajar,
          unitPondok: data.unitPondok,
          kamar: data.kamar,
          dusun: data.dusun,
          rtRw: data.rtRw,
          desa: data.desa,
          kecamatan: data.kecamatan,
          kabupatenKota: data.kabupatenKota,
          namaMediator: data.namaMediator,
        },
      })
        await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: created.id })
        return created
      })
      return result
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && (error as { code?: string }).code === 'P2002') {
        throw new ApiError('CONFLICT', 'Akun sudah menjadi delegasi', 409)
      }
      throw error
    }
  }

  async updateDelegasiSafari(id: string, data: UpdateDelegasiData, audit: DelegasiAuditDraft) {
    return prisma.$transaction(async (tx) => {
      const result = await tx.delegasiSafari.updateMany({
        where: { id, deletedAt: null },
        data: { ...data },
      })
      if (result.count === 0) {
        throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
      }
      await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: id })
      const updated = await tx.delegasiSafari.findUniqueOrThrow({ where: { id } })
      return updated
    })
  }

  async softDeleteDelegasiSafari(id: string, audit: DelegasiAuditDraft) {
    await prisma.$transaction(async (tx) => {
      const result = await tx.delegasiSafari.updateMany({
        where: { id, deletedAt: null },
        data: { deletedAt: new Date() },
      })
      if (result.count === 0) {
        throw new ApiError('NOT_FOUND', 'Delegasi tidak ditemukan', 404)
      }
      await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: id })
    })
  }

  async listDelegasiSafari(filter: { panitiaSafariDaerahId?: string; status?: string; page: number; limit: number }) {
    const where: Record<string, unknown> = { deletedAt: null }
    if (filter.panitiaSafariDaerahId) where.panitiaSafariDaerahId = filter.panitiaSafariDaerahId
    if (filter.status) where.status = filter.status
    const [rows, total] = await Promise.all([
      prisma.delegasiSafari.findMany({
        where,
        orderBy: [{ namaLengkap: 'asc' }],
        skip: (filter.page - 1) * filter.limit,
        take: filter.limit,
      }),
      prisma.delegasiSafari.count({ where }),
    ])
    return { rows, total }
  }

  async findPanitiaIdByUserId(userId: string) {
    const link = await prisma.userPanitia.findUnique({
      where: { userId },
      select: { panitiaSafariDaerahId: true },
    })
    return link?.panitiaSafariDaerahId ?? null
  }

  async findPanitiaById(id: string) {
    return prisma.panitiaSafariDaerah.findUnique({
      where: { id },
      select: { id: true, unitId: true, deletedAt: true },
    })
  }

  async findUserById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, role: true, deletedAt: true },
    })
  }

  async findActiveDelegasiByUserId(userId: string) {
    return prisma.delegasiSafari.findFirst({
      where: { userId, deletedAt: null },
    })
  }

  async recordAudit(audit: DelegasiAuditDraft & { entityId: string }) {
    await writeAudit(prisma, audit)
  }

  async findDelegasiById(id: string) {
    return prisma.delegasiSafari.findUnique({ where: { id } })
  }
  async findDelegasiByUser(userId: string) {
    return prisma.delegasiSafari.findFirst({ where: { userId, status: 'AKTIF' } })
  }
  async createJurnal(data: CreateJurnalData) {
    return prisma.jurnalHarianSafari.create({ data })
  }
}
