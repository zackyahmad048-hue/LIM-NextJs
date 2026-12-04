// modules/wajib-khidmah/infrastructure/prisma-absensi.repository.ts
import { prisma } from '@/lib/prisma'
import { StatusAbsensi, type AbsensiHarian } from '@/generated/client'
import type { AbsensiRepository } from '@/modules/wajib-khidmah/domain/absensi.repository'
import type { RekapBulanan, RekapHarianDetail } from '@/modules/wajib-khidmah/domain/absensi.types'

export class PrismaAbsensiRepository implements AbsensiRepository {
  async findOrCreate(
    penugasanId: string,
    userId: string,
    tanggal: Date,
    data: { status: StatusAbsensi; jumlahJamaah?: number | null; keterangan?: string | null }
  ): Promise<AbsensiHarian> {
    const start = new Date(tanggal)
    start.setHours(0, 0, 0, 0)
    const end = new Date(tanggal)
    end.setHours(23, 59, 59, 999)

    const existing = await prisma.absensiHarian.findFirst({
      where: {
        penugasanId,
        userId,
        tanggal: { gte: start, lte: end },
      },
    })

    if (existing) {
      return prisma.absensiHarian.update({
        where: { id: existing.id },
        data: {
          status: data.status,
          jumlahJamaah: data.jumlahJamaah ?? null,
          keterangan: data.keterangan ?? null,
        },
      })
    }

    return prisma.absensiHarian.create({
      data: {
        penugasanId,
        userId,
        tanggal,
        status: data.status,
        jumlahJamaah: data.jumlahJamaah ?? null,
        keterangan: data.keterangan ?? null,
      },
    })
  }

  async findByPenugasanAndTanggal(
    penugasanId: string,
    userId: string,
    tanggal: Date
  ): Promise<AbsensiHarian | null> {
    const start = new Date(tanggal)
    start.setHours(0, 0, 0, 0)
    const end = new Date(tanggal)
    end.setHours(23, 59, 59, 999)

    return prisma.absensiHarian.findFirst({
      where: {
        penugasanId,
        userId,
        tanggal: { gte: start, lte: end },
      },
    })
  }

  async listByPenugasan(
    penugasanId: string,
    tanggalMulai: Date,
    tanggalSelesai: Date
  ): Promise<AbsensiHarian[]> {
    return prisma.absensiHarian.findMany({
      where: {
        penugasanId,
        tanggal: { gte: tanggalMulai, lte: tanggalSelesai },
      },
      orderBy: { tanggal: 'asc' },
    })
  }

  async listByGuruBantu(
    guruBantuId: string,
    tanggalMulai: Date,
    tanggalSelesai: Date
  ): Promise<AbsensiHarian[]> {
    return prisma.absensiHarian.findMany({
      where: {
        userId: guruBantuId,
        tanggal: { gte: tanggalMulai, lte: tanggalSelesai },
      },
      orderBy: { tanggal: 'asc' },
      include: { penugasan: { include: { lembaga: true } } },
    })
  }

  async rekapBulanan(
    penugasanId: string,
    bulan: number,
    tahun: number
  ): Promise<RekapBulanan | null> {
    const start = new Date(tahun, bulan - 1, 1)
    const end = new Date(tahun, bulan, 0)

    const rows = await prisma.absensiHarian.findMany({
      where: {
        penugasanId,
        tanggal: { gte: start, lte: end },
      },
    })

    if (rows.length === 0) return null

    const totalHadir = rows.filter((r) => r.status === 'HADIR').length
    const totalIzin = rows.filter((r) => r.status === 'IZIN').length
    const totalSick = rows.filter((r) => r.status === 'SICK').length
    const totalAlfa = rows.filter((r) => r.status === 'ALFA').length
    const totalRemukan = rows.filter((r) => r.status === 'REMUKAN').length
    const totalWithJamaah = rows.filter((r) => r.jumlahJamaah != null)
    const totalJamaah = totalWithJamaah.reduce(
      (acc, r) => acc + (r.jumlahJamaah ?? 0),
      0
    )

    return {
      bulan,
      tahun,
      totalHadir,
      totalIzin,
      totalSick,
      totalAlfa,
      totalRemukan,
      hariEfektif: rows.length,
      rataRataJamaah: totalWithJamaah.length > 0 ? totalJamaah / totalWithJamaah.length : null,
      persentaseKehadiran: rows.length > 0 ? (totalHadir / rows.length) * 100 : 0,
      detailHarian: rows.map((r) => ({
        tanggal: r.tanggal,
        hari: r.tanggal.toLocaleDateString('id-ID', { weekday: 'long' }),
        status: r.status as StatusAbsensi,
        jumlahJamaah: r.jumlahJamaah ?? undefined,
        keterangan: r.keterangan ?? undefined,
      })),
    }
  }

  async rekapDetailHarian(
    penugasanId: string,
    tanggal: Date
  ): Promise<RekapHarianDetail | null> {
    const start = new Date(tanggal)
    start.setHours(0, 0, 0, 0)
    const end = new Date(tanggal)
    end.setHours(23, 59, 59, 999)

    const row = await prisma.absensiHarian.findFirst({
      where: {
        penugasanId,
        tanggal: { gte: start, lte: end },
      },
    })

    if (!row) return null

    const hari = row.tanggal.toLocaleDateString('id-ID', { weekday: 'long' })

    return {
      tanggal: row.tanggal,
      hari,
      status: row.status,
      jumlahJamaah: row.jumlahJamaah ?? undefined,
      keterangan: row.keterangan ?? undefined,
    }
  }
}