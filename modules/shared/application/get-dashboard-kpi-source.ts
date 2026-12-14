// modules/shared/application/get-dashboard-kpi-source.ts
// Prisma akses untuk KPI dashboard hanya di layer application.
import { prisma } from '@/lib/prisma'

export interface DashboardKpiCounts {
  persuratan: { byStatus: { status: string; count: number }[] }
  wajibKhidmah: { laporanMinggu: number; honorBelum: number; evaluasiMenungguPusat: number }
  safari: { delegasi: number; jurnalPending: number }
  pesantrenRamadan: { sekolah: number; penugasanBerjalan: number; laporanHarian: number }
  falak: { jadwal: number; penetapan: number }
  cms: { draft: number; published: number }
  dakwahDigital: { pendingReview: number; published: number }
  daerahBinaan: { total: number; lulusGradsiasi: number; laporanBulanan: number }
}

export async function getDashboardKpiSource(
  periode: { minggu: number; tahun: number },
  now: Date = new Date(),
): Promise<DashboardKpiCounts> {
  // Satu transaksi interaktif agar RLS set_config berlaku sekali dan koneksi Neon tidak membludak.
  return prisma.$transaction(async (tx) => {
    const [
      letterGroups,
      laporanMinggu,
      honorBelum,
      evaluasiMenungguPusat,
      delegasiSafari,
      jurnalPending,
      sekolahMitra,
      penugasanBerjalan,
      laporanHarianPengajar,
      jadwalShalat,
      penetapanAwalBulan,
      artikelDraft,
      artikelPublished,
      dakwahPending,
      dakwahPublished,
      daerahBinaanTotal,
      daerahBinaanLulus,
      laporanBulananBinaan,
    ] = await Promise.all([
      tx.letter.groupBy({ by: ['status'], _count: { _all: true } }),
      tx.laporanMingguan.count({
        where: { periodeMinggu: periode.minggu, periodeTahun: periode.tahun, tanggalLapor: { lte: now } },
      }),
      tx.laporanMingguan.count({
        where: {
          periodeMinggu: periode.minggu,
          periodeTahun: periode.tahun,
          tanggalLapor: { lte: now },
          statusHonor: 'BELUM',
        },
      }),
      tx.evaluasiKasus.count({ where: { statusMediasi: 'MENUNGGU_PUSAT' } }),
      tx.delegasiSafari.count(),
      tx.approvalJurnal.count({ where: { isApproved: false } }),
      tx.sekolahMitra.count(),
      tx.penugasanPesantren.count({ where: { status: 'BERJALAN' } }),
      tx.laporanHarianPengajar.count(),
      tx.jadwalShalat.count(),
      tx.penetapanAwalBulan.count(),
      tx.article.count({ where: { status: 'DRAFT' } }),
      tx.article.count({ where: { status: 'PUBLISHED' } }),
      tx.kontenDakwah.count({ where: { status: 'PENDING_REVIEW' } }),
      tx.kontenDakwah.count({ where: { status: 'PUBLISHED' } }),
      tx.daerahBinaan.count(),
      tx.daerahBinaan.count({ where: { status: 'LULUS_GRADUASI' } }),
      tx.laporanBulananBinaan.count(),
    ])

    return {
      persuratan: { byStatus: letterGroups.map((g) => ({ status: g.status, count: g._count._all })) },
      wajibKhidmah: { laporanMinggu, honorBelum, evaluasiMenungguPusat },
      safari: { delegasi: delegasiSafari, jurnalPending },
      pesantrenRamadan: { sekolah: sekolahMitra, penugasanBerjalan, laporanHarian: laporanHarianPengajar },
      falak: { jadwal: jadwalShalat, penetapan: penetapanAwalBulan },
      cms: { draft: artikelDraft, published: artikelPublished },
      dakwahDigital: { pendingReview: dakwahPending, published: dakwahPublished },
      daerahBinaan: { total: daerahBinaanTotal, lulusGradsiasi: daerahBinaanLulus, laporanBulanan: laporanBulananBinaan },
    }
  })
}
