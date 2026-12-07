// modules/shared/application/get-dashboard-kpi-source.ts
// Prisma akses untuk KPI dashboard hanya di layer application.
import { prisma } from '@/lib/prisma'

export async function getDashboardKpiSource() {
  return Promise.all([
    prisma.letter.findMany({ select: { id: true, status: true } }),
    prisma.laporanMingguan.findMany({
      select: {
        id: true,
        periodeMinggu: true,
        periodeTahun: true,
        tanggalLapor: true,
        statusHonor: true,
      },
    }),
    prisma.evaluasiKasus.findMany({ select: { id: true, statusMediasi: true } }),
    prisma.delegasiSafari.findMany({ select: { id: true, status: true } }),
    prisma.approvalJurnal.findMany({
      select: { id: true, delegasiId: true, isApproved: true },
    }),
    prisma.sekolahMitra.findMany({ select: { id: true, unitId: true } }),
    prisma.penugasanPesantren.findMany({ select: { id: true, status: true } }),
    prisma.laporanHarianPengajar.findMany({ select: { id: true, penugasanId: true } }),
    prisma.jadwalShalat.findMany({ select: { id: true, tanggal: true } }),
    prisma.penetapanAwalBulan.findMany({ select: { id: true, status: true } }),
    prisma.article.findMany({ select: { id: true, status: true } }),
    prisma.kontenDakwah.findMany({ select: { id: true, status: true } }),
    prisma.daerahBinaan.findMany({ select: { id: true, status: true } }),
    prisma.laporanBulananBinaan.findMany({ select: { id: true } }),
  ])
}
