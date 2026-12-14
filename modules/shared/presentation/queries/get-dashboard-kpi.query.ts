// modules/shared/presentation/queries/get-dashboard-kpi.query.ts
import { getDashboardKpiSource } from "@/modules/shared/application/get-dashboard-kpi-source";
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
import { getJakartaIsoWeek } from "@/modules/shared/domain/jakarta-date";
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
  ] = await getDashboardKpiSource();

  // "Laporan Minggu" = periode minggu berjalan (Senin–Minggu, kalender WIB).
  const periodeWajibKhidmah = getJakartaIsoWeek(new Date());

  return {
    persuratan: calculatePersuratanKpi(letters),
    wajibKhidmah: calculateWajibKhidmahKpi(
      { laporanMingguan, evaluasiKasus },
      periodeWajibKhidmah,
    ),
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
