// modules/shared/domain/kpi.rules.ts

import { LETTER_STATUSES } from "./kpi.types";
import type { KpiItem, ModuleKpiKey, ModuleKpiResult } from "./kpi.types";

const isLetterStatus = (
  value: string,
): value is (typeof LETTER_STATUSES)[number] =>
  (LETTER_STATUSES as readonly string[]).includes(value);

function result(module: ModuleKpiKey, items: KpiItem[]): ModuleKpiResult {
  return { module, items };
}

// KPI Persuratan: total surat, surat terkirim, dan surat belum terkirim.
// Status tidak dikenal diabaikan; status SENT menjadi dasar hitung pending.
export function calculatePersuratanKpi(
  byStatus: { status: string; count: number }[],
): ModuleKpiResult {
  let total = 0;
  let sent = 0;
  for (const row of byStatus) {
    if (!isLetterStatus(row.status)) continue;
    total += row.count;
    if (row.status === "SENT") sent += row.count;
  }

  return result("persuratan", [
    { id: "total", label: "Total Surat", value: total },
    { id: "sent", label: "Surat Terkirim", value: sent },
    { id: "pending", label: "Surat Belum Terkirim", value: total - sent },
  ]);
}

// KPI Wajib Khidmah: laporan minggu berjalan, evaluasi MENUNGGU_PUSAT, dan honor tidak sesuai.
// Filter periode/tanggalLapor/statusHonor diterapkan di query layer (get-dashboard-kpi-source).
export function calculateWajibKhidmahKpi(input: {
  laporanMinggu: number;
  honorBelum: number;
  evaluasiMenungguPusat: number;
}): ModuleKpiResult {
  return result("wajibKhidmah", [
    { id: "laporan", label: "Laporan Minggu", value: input.laporanMinggu },
    {
      id: "evaluasi",
      label: "Evaluasi Menunggu Pusat",
      value: input.evaluasiMenungguPusat,
    },
    { id: "honor", label: "Honor Tidak Sesuai", value: input.honorBelum },
  ]);
}

// KPI Safari: jumlah delegasi safari dan jumlah approval jurnal yang belum disetujui.
export function calculateSafariKpi(input: {
  delegasi: number;
  jurnalPending: number;
}): ModuleKpiResult {
  return result("safari", [
    { id: "delegasi", label: "Delegasi Safari", value: input.delegasi },
    {
      id: "jurnalPending",
      label: "Jurnal Pending Approval",
      value: input.jurnalPending,
    },
  ]);
}

// KPI Pesantren Ramadan: sekolah mitra, penugasan pengajar, dan laporan harian pengajar.
export function calculatePesantrenRamadanKpi(input: {
  sekolah: number;
  penugasanBerjalan: number;
  laporanHarian: number;
}): ModuleKpiResult {
  return result("pesantrenRamadan", [
    { id: "sekolah", label: "Sekolah Mitra", value: input.sekolah },
    { id: "penugasan", label: "Penugasan Berjalan", value: input.penugasanBerjalan },
    { id: "laporan", label: "Laporan Harian Pengajar", value: input.laporanHarian },
  ]);
}

// KPI Digital Falak: jadwal shalat dan penetapan awal bulan.
export function calculateFalakKpi(input: {
  jadwal: number;
  penetapan: number;
}): ModuleKpiResult {
  return result("falak", [
    { id: "jadwal", label: "Jadwal Shalat", value: input.jadwal },
    { id: "penetapan", label: "Penetapan Awal Bulan", value: input.penetapan },
  ]);
}

// KPI CMS: jumlah artikel berstatus draft dan published.
export function calculateCmsKpi(input: {
  draft: number;
  published: number;
}): ModuleKpiResult {
  return result("cms", [
    { id: "draft", label: "Draft", value: input.draft },
    { id: "published", label: "Published", value: input.published },
  ]);
}

// KPI Dakwah Digital: konten pending review dan published.
export function calculateDakwahDigitalKpi(input: {
  pendingReview: number;
  published: number;
}): ModuleKpiResult {
  return result("dakwahDigital", [
    { id: "pending", label: "Pending Review", value: input.pendingReview },
    { id: "published", label: "Published", value: input.published },
  ]);
}

// KPI Daerah Binaan: jumlah wilayah binaan, wilayah lulus gradiasi, dan laporan bulanan.
export function calculateDaerahBinaanKpi(input: {
  total: number;
  lulusGradsiasi: number;
  laporanBulanan: number;
}): ModuleKpiResult {
  return result("daerahBinaan", [
    { id: "daerah", label: "Wilayah Binaan", value: input.total },
    { id: "lulus", label: "Lulus Gradsiasi", value: input.lulusGradsiasi },
    { id: "laporan", label: "Laporan Bulanan", value: input.laporanBulanan },
  ]);
}
