import { hashPassword } from 'better-auth/crypto'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/api/errors'
import type { DelegasiAuditDraft, DelegasiRepository, CreateDelegasiData, DelegasiSafariRecord, UpdateDelegasiData, CreateJurnalData, CreateDelegasiDenganAkunData, HasilAkunDelegasi, DelegasiSafariListFilter, DelegasiSafariListRow } from '@/modules/safari/domain/delegasi-safari.repository'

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

/** Relasi yang dibutuhkan baris daftar (email akun + identitas panitia) — satu query, tanpa N+1. */
const INCLUDE_BARIS_DAFTAR = {
  user: { select: { email: true, nonaktifAt: true, deletedAt: true } },
  panitiaSafariDaerah: { select: { kodeIndeks: true, nama: true } },
} as const

type BarisMentahDelegasi = DelegasiSafariRecord & {
  user: { email: string; nonaktifAt: Date | null; deletedAt: Date | null }
  panitiaSafariDaerah: { kodeIndeks: string; nama: string } | null
}

function keBarisDaftar(row: BarisMentahDelegasi): DelegasiSafariListRow {
  const { user, panitiaSafariDaerah, ...rest } = row
  return {
    ...rest,
    emailAkun: user.email,
    akunNonaktifAt: user.nonaktifAt,
    akunDihapusAt: user.deletedAt,
    panitiaKodeIndeks: panitiaSafariDaerah?.kodeIndeks ?? null,
    panitiaNama: panitiaSafariDaerah?.nama ?? null,
  }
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
    kelas: data.kelas,
    bagian: data.bagian,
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
  /**
   * ADR-019: satu transaksi — User (role dipaksa server) + account credential
   * (hash via hasher Better Auth) + delegasi + audit.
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

  async listDelegasiSafari(filter: DelegasiSafariListFilter): Promise<{ rows: DelegasiSafariListRow[]; total: number }> {
    const and: Record<string, unknown>[] = []
    const where: Record<string, unknown> = { deletedAt: null }
    if (filter.panitiaSafariDaerahId) where.panitiaSafariDaerahId = filter.panitiaSafariDaerahId
    if (filter.jenisPondok) where.jenisPondok = filter.jenisPondok
    if (filter.kelas) where.kelas = filter.kelas
    if (filter.kategoriDelegasi) where.kategoriDelegasi = filter.kategoriDelegasi
    const q = filter.q?.trim()
    if (q) {
      and.push({
        OR: [
          { namaLengkap: { contains: q, mode: 'insensitive' } },
          { noHp: { contains: q, mode: 'insensitive' } },
          { user: { email: { contains: q, mode: 'insensitive' } } },
        ],
      })
    }
    if (filter.status === 'aktif') {
      and.push({ status: 'AKTIF', user: { nonaktifAt: null, deletedAt: null } })
    } else if (filter.status === 'nonaktif') {
      and.push({
        OR: [
          { status: { not: 'AKTIF' } },
          { user: { nonaktifAt: { not: null } } },
          { user: { deletedAt: { not: null } } },
        ],
      })
    }
    if (and.length > 0) where.AND = and

    const [rawRows, total] = await Promise.all([
      prisma.delegasiSafari.findMany({
        where,
        orderBy: [{ namaLengkap: 'asc' }],
        skip: (filter.page - 1) * filter.limit,
        take: filter.limit,
        include: INCLUDE_BARIS_DAFTAR,
      }),
      prisma.delegasiSafari.count({ where }),
    ])
    return { rows: rawRows.map(keBarisDaftar), total }
  }

  /** Baris untuk form ubah: dibaca langsung dengan id, di luar daftar terpaginasi (RLS tetap membatasi). */
  async findDelegasiSafariById(id: string): Promise<DelegasiSafariListRow | null> {
    const row = await prisma.delegasiSafari.findFirst({
      where: { id, deletedAt: null },
      include: INCLUDE_BARIS_DAFTAR,
    })
    return row ? keBarisDaftar(row) : null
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
