// modules/wajib-khidmah/presentation/queries/fetch-rekap-bulanan.query.ts
import { prisma } from '@/lib/prisma'
import type { RekapBulanan } from '@/modules/wajib-khidmah/domain/absensi.types'
import type { StatusAbsensi } from '@/modules/wajib-khidmah/domain/absensi.types'

export async function fetchRekapBulanan(
  penugasanId: string,
  bulan: number,
  tahun: number
): Promise<{ data: RekapBulanan | null }> {
  const start = new Date(tahun, bulan - 1, 1)
  const end = new Date(tahun, bulan, 0)

  const rows = await prisma.absensiHarian.findMany({
    where: {
      penugasanId,
      tanggal: { gte: start, lte: end },
    },
    orderBy: { tanggal: 'asc' },
  })

  if (rows.length === 0) {
    return { data: null }
  }

  const totalHadir = rows.filter((r) => r.status === 'HADIR').length
  const totalIzin = rows.filter((r) => r.status === 'IZIN').length
  const totalSick = rows.filter((r) => r.status === 'SICK').length
  const totalAlfa = rows.filter((r) => r.status === 'ALFA').length
  const totalRemukan = rows.filter((r) => r.status === 'REMUKAN').length
  const totalWithJamaah = rows.filter((r) => r.jumlahJamaah != null)
  const totalJamaah = totalWithJamaah.reduce((acc, r) => acc + (r.jumlahJamaah ?? 0), 0)

  return {
    data: {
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
    },
  }
}