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
  // "Laporan Minggu" = periode minggu berjalan (Senin–Minggu, kalender WIB).
  const now = new Date();
  const periodeWajibKhidmah = getJakartaIsoWeek(now);
  const source = await getDashboardKpiSource(periodeWajibKhidmah, now);

  return {
    persuratan: calculatePersuratanKpi(source.persuratan.byStatus),
    wajibKhidmah: calculateWajibKhidmahKpi(source.wajibKhidmah),
    safari: calculateSafariKpi(source.safari),
    pesantrenRamadan: calculatePesantrenRamadanKpi(source.pesantrenRamadan),
    falak: calculateFalakKpi(source.falak),
    cms: calculateCmsKpi(source.cms),
    dakwahDigital: calculateDakwahDigitalKpi(source.dakwahDigital),
    daerahBinaan: calculateDaerahBinaanKpi(source.daerahBinaan),
  };
}
