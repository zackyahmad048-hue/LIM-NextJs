// modules/shared/domain/kpi.types.ts

export const LETTER_STATUSES = [
  "DIKETIK",
  "REVIEW",
  "APPROVED",
  "SENT",
  "ARCHIVED",
] as const;
export type LetterStatus = (typeof LETTER_STATUSES)[number];

export const STATUS_MEDISI = [
  "MENUNGGU_PUSAT",
  "MEDIASI_CABANG",
  "EVALUASI_INDUK",
  "SELESAI",
  "DICABUT",
] as const;
export type StatusMediasi = (typeof STATUS_MEDISI)[number];

export const STATUS_HONOR = [
  "SUDAH_SESUAI",
  "BELUM",
  "SEBAGIAN",
  "TIDAK_BERLAKU",
] as const;
export type StatusHonor = (typeof STATUS_HONOR)[number];

export type ModuleKpiKey =
  | "persuratan"
  | "wajibKhidmah"
  | "safari"
  | "pesantrenRamadan"
  | "falak"
  | "cms"
  | "dakwahDigital"
  | "daerahBinaan";

export interface KpiItem {
  id: string;
  label: string;
  value: number;
  trend?: number;
  trendData?: number[];
  trendColor?: string;
  chartData?: { name: string; value: number }[];
  distributionData?: { name: string; value: number; color?: string }[];
}

export interface ModuleKpiResult {
  module: ModuleKpiKey;
  items: KpiItem[];
}

export interface DashboardKpiResult {
  persuratan: ModuleKpiResult;
  wajibKhidmah: ModuleKpiResult;
  safari: ModuleKpiResult;
  pesantrenRamadan: ModuleKpiResult;
  falak: ModuleKpiResult;
  cms: ModuleKpiResult;
  dakwahDigital: ModuleKpiResult;
  daerahBinaan: ModuleKpiResult;
}

// Judul tampilan KPI per modul (label UI, bukan aturan bisnis).
export const MODULE_KPI_TITLES: Record<ModuleKpiKey, string> = {
  persuratan: "Persuratan",
  wajibKhidmah: "Wajib Khidmah",
  safari: "Safari Ramadan",
  pesantrenRamadan: "Pesantren Ramadan",
  falak: "Digital Falak",
  cms: "CMS",
  dakwahDigital: "Dakwah Digital",
  daerahBinaan: "Daerah Binaan",
};
