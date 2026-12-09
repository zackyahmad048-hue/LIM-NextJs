// modules/shared/application/get-dashboard-kpi-source.ts
// Prisma akses untuk KPI dashboard hanya di layer application.
import { prisma } from '@/lib/prisma'

export async function getDashboardKpiSource() {
  // Satu transaksi untuk seluruh KPI: RLS set_config cukup sekali dan dashboard
  // tidak membuka belasan transaksi bersamaan ke Neon (penyebab pool timeout).
  return prisma.$transaction(async (tx) =>
    Promise.all([
      tx.letter.findMany({ select: { id: true, status: true } }),
      tx.laporanMingguan.findMany({
        select: {
          id: true,
          periodeMinggu: true,
          periodeTahun: true,
          tanggalLapor: true,
          statusHonor: true,
        },
      }),
      tx.evaluasiKasus.findMany({ select: { id: true, statusMediasi: true } }),
      tx.delegasiSafari.findMany({ select: { id: true, status: true } }),
      tx.approvalJurnal.findMany({
        select: { id: true, delegasiId: true, isApproved: true },
      }),
      tx.sekolahMitra.findMany({ select: { id: true, unitId: true } }),
      tx.penugasanPesantren.findMany({ select: { id: true, status: true } }),
      tx.laporanHarianPengajar.findMany({ select: { id: true, penugasanId: true } }),
      tx.jadwalShalat.findMany({ select: { id: true, tanggal: true } }),
      tx.penetapanAwalBulan.findMany({ select: { id: true, status: true } }),
      tx.article.findMany({ select: { id: true, status: true } }),
      tx.kontenDakwah.findMany({ select: { id: true, status: true } }),
      tx.daerahBinaan.findMany({ select: { id: true, status: true } }),
      tx.laporanBulananBinaan.findMany({ select: { id: true } }),
    ]),
  )
}
