import { hashPassword } from 'better-auth/crypto'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { DelegasiAuditDraft, DelegasiRepository, CreateDelegasiData, UpdateDelegasiData, CreateJurnalData, CreateDelegasiDenganAkunData, HasilAkunDelegasi } from '@/modules/safari/domain/delegasi-safari.repository'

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

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && (error as { code?: string }).code === 'P2002'
}

/** P2002 -> ApiError CONFLICT dengan pesan sesuai constraint (email user vs delegasi aktif). */
export function konversiDuplikat(error: unknown): ApiError | null {
  if (!isUniqueViolation(error)) return null
  const target = String((error as { meta?: { target?: unknown } }).meta?.target ?? '')
  if (target.includes('userId')) return new ApiError('CONFLICT', 'Akun sudah menjadi delegasi', 409)
  if (target.includes('email')) return new ApiError('CONFLICT', 'Email sudah terdaftar', 409)
  return null
}

function keDataDelegasi(data: CreateDelegasiData) {
  return {
    userId: data.userId,
    namaLengkap: data.namaLengkap,
    noHp: data.noHp,
    asalPondok: data.asalPondok,
    status: 'AKTIF' as const,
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
    titikMukim: data.titikMukim,
    titikDakwah: data.titikDakwah,
    dusun: data.dusun,
    rtRw: data.rtRw,
    desa: data.desaKelurahan,
    kecamatan: data.kecamatan,
    kabupatenKota: data.kabupatenKota,
    namaMediator: data.namaMediator,
  }
}

export class PrismaDelegasiRepository implements DelegasiRepository {
  async createDelegasi(data: CreateDelegasiData) {
    return prisma.delegasiSafari.create({ data: keDataDelegasi(data) })
  }

  async createDelegasiSafari(data: CreateDelegasiData, audit: DelegasiAuditDraft) {
    try {
      return await prisma.$transaction(async (tx) => {
        const created = await tx.delegasiSafari.create({ data: keDataDelegasi(data) })
        await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: created.id })
        return created
      })
    } catch (error) {
      const konflik = konversiDuplikat(error)
      if (konflik) throw konflik
      throw error
    }
  }

  /**
   * ADR-019: satu transaksi — User (role dipaksa server) + account credential
   * (hash via hasher Better Auth, sama dengan default signUpEmail) + delegasi + audit.
   * Password plaintext hanya dipakai untuk hash di sini; tidak disimpan, tidak masuk audit.
   */
  async createDelegasiDenganAkun(data: CreateDelegasiDenganAkunData, audit: DelegasiAuditDraft): Promise<HasilAkunDelegasi> {
    try {
      return await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            name: data.akun.nama,
            email: data.akun.email,
            role: 'DELEGASI_SAFARI_DAERAH',
            accountType: 'PERSONAL',
            emailVerified: true,
            // ADR-019: akun delegasi baru wajib ganti sandi di login pertama.
            mustChangePassword: true,
          },
        })
        await tx.account.create({
          data: {
            userId: user.id,
            accountId: user.id,
            providerId: 'credential',
            password: await hashPassword(data.akun.password),
          },
        })
        const delegasi = await tx.delegasiSafari.create({
          data: keDataDelegasi({ ...data.delegasi, userId: user.id }),
        })
        await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: delegasi.id })
        return { user: { id: user.id, email: user.email }, delegasi }
      })
    } catch (error) {
      const konflik = konversiDuplikat(error)
      if (konflik) throw konflik
      throw error
    }
  }

  /**
   * ADR-019: reset sandi delegasi dalam satu transaksi — hash sandi baru (hasher
   * Better Auth), set mustChangePassword, cabut semua sesi aktif, tulis audit.
   * Akun credential tidak ditemukan atau audit gagal = rollback semua, dan
   * sandi baru tidak pernah dikembalikan ke pemanggil.
   */
  async resetSandiDelegasi(userId: string, delegasiId: string, password: string, audit: DelegasiAuditDraft): Promise<{ email: string }> {
    return prisma.$transaction(async (tx) => {
      const user = await tx.user.update({
        where: { id: userId },
        data: { mustChangePassword: true },
        select: { email: true },
      })
      const updated = await tx.account.updateMany({
        where: { userId, providerId: 'credential' },
        data: { password: await hashPassword(password) },
      })
      if (updated.count === 0) {
        throw new ApiError('NOT_FOUND', 'Akun login tidak ditemukan', 404)
      }
      await tx.session.deleteMany({ where: { userId } })
      await writeAudit(tx as unknown as typeof prisma, { ...audit, entityId: delegasiId })
      return { email: user.email }
    })
  }

  /** Kandidat akun delegasi: berrole DELEGASI_SAFARI_DAERAH, aktif, belum punya delegasi aktif. */
  async listKandidatUserDelegasi() {
    const users = await prisma.user.findMany({
      where: { role: 'DELEGASI_SAFARI_DAERAH', deletedAt: null },
      select: { id: true, name: true, email: true },
      orderBy: [{ name: 'asc' }],
    })
    if (users.length === 0) return []
    const terpakai = await prisma.delegasiSafari.findMany({
      where: { deletedAt: null, userId: { in: users.map((u) => u.id) } },
      select: { userId: true },
    })
    const dipakai = new Set(terpakai.map((t) => t.userId))
    return users.filter((u) => !dipakai.has(u.id))
  }

  async updateDelegasiSafari(id: string, data: UpdateDelegasiData, audit: DelegasiAuditDraft) {
    const { desaKelurahan, ...rest } = data
    return prisma.$transaction(async (tx) => {
      const result = await tx.delegasiSafari.updateMany({
        where: { id, deletedAt: null },
        data: { ...rest, ...(desaKelurahan !== undefined ? { desa: desaKelurahan } : {}) },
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
      select: { id: true, email: true, role: true, deletedAt: true },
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
