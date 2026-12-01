// modules/shared/presentation/queries/get-dashboard-kpi.query.ts
import { prisma } from "@/lib/prisma";
import {
  calculateCmsKpi,
  calculateDaerahBinaanKpi,
  calculateDakwahDigitalKpi,
  calculateFalakKpi,
  calculatePesantrenRamadanKpi,
  calculatePersuratanKpi,
  calculateSafariKpi,
  calculateWajibKhidmahKpi,
} from "@/modules/shared/domain/kpi.rules";
import type { DashboardKpiResult } from "@/modules/shared/domain/kpi.types";

// Semua query berjalan dalam tenant context (RLS) dari action pemanggil;
// scope data tidak disaring manual di sini.
export async function getDashboardKpiData(): Promise<DashboardKpiResult> {
  const [
    letters,
    laporanMingguan,
    evaluasiKasus,
    delegasiSafari,
    approvalJurnal,
    sekolahMitra,
    penugasanPesantren,
    laporanHarianPengajar,
    jadwalShalat,
    penetapanAwalBulan,
    artikel,
    kontenDakwah,
    daerahBinaan,
    laporanBulanan,
  ] = await Promise.all([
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
    prisma.evaluasiKasus.findMany({
      select: { id: true, statusMediasi: true },
    }),
    prisma.delegasiSafari.findMany({ select: { id: true, status: true } }),
    prisma.approvalJurnal.findMany({
      select: { id: true, delegasiId: true, isApproved: true },
    }),
    prisma.sekolahMitra.findMany({ select: { id: true, unitId: true } }),
    prisma.penugasanPesantren.findMany({ select: { id: true, status: true } }),
    prisma.laporanHarianPengajar.findMany({
      select: { id: true, penugasanId: true },
    }),
    prisma.jadwalShalat.findMany({ select: { id: true, tanggal: true } }),
    prisma.penetapanAwalBulan.findMany({ select: { id: true, status: true } }),
    prisma.article.findMany({ select: { id: true, status: true } }),
    prisma.kontenDakwah.findMany({ select: { id: true, status: true } }),
    prisma.daerahBinaan.findMany({ select: { id: true, status: true } }),
    prisma.laporanBulananBinaan.findMany({ select: { id: true } }),
  ]);

  return {
    persuratan: calculatePersuratanKpi(letters),
    wajibKhidmah: calculateWajibKhidmahKpi({ laporanMingguan, evaluasiKasus }),
    safari: calculateSafariKpi({ delegasiSafari, approvalJurnal }),
    pesantrenRamadan: calculatePesantrenRamadanKpi({
      sekolahMitra,
      penugasanPesantren,
      laporanHarianPengajar,
    }),
    falak: calculateFalakKpi({ jadwalShalat, penetapanAwalBulan }),
    cms: calculateCmsKpi({ artikel }),
    dakwahDigital: calculateDakwahDigitalKpi({ konten: kontenDakwah }),
    daerahBinaan: calculateDaerahBinaanKpi({ daerahBinaan, laporanBulanan }),
  };
}
