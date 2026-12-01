// modules/shared/domain/kpi.rules.ts

import { LETTER_STATUSES, STATUS_HONOR } from "./kpi.types";
import type { KpiItem, ModuleKpiKey, ModuleKpiResult } from "./kpi.types";

const isLetterStatus = (
  value: string,
): value is (typeof LETTER_STATUSES)[number] =>
  (LETTER_STATUSES as readonly string[]).includes(value);

const isStatusHonor = (value: string): value is (typeof STATUS_HONOR)[number] =>
  (STATUS_HONOR as readonly string[]).includes(value);

function result(module: ModuleKpiKey, items: KpiItem[]): ModuleKpiResult {
  return { module, items };
}

// KPI Persuratan: total surat, surat terkirim, dan surat belum terkirim.
// Status tidak dikenal diabaikan; status SENT menjadi dasar hitung pending.
export function calculatePersuratanKpi(
  letters: { id: string; status: string }[],
): ModuleKpiResult {
  const valid = letters.filter((letter) => isLetterStatus(letter.status));
  const sent = valid.filter((letter) => letter.status === "SENT").length;

  return result("persuratan", [
    { id: "total", label: "Total Surat", value: valid.length },
    { id: "sent", label: "Surat Terkirim", value: sent },
    {
      id: "pending",
      label: "Surat Belum Terkirim",
      value: valid.length - sent,
    },
  ]);
}

// KPI Wajib Khidmah: laporan minggu berjalan, evaluasi MENUNGGU_PUSAT, dan honor tidak sesuai.
// shortcut: domain hanya menghitung; penyaring periode/tanggal ada di query layer (use case).
export function calculateWajibKhidmahKpi(
  input: {
    laporanMingguan: {
      id: string;
      periodeMinggu: number;
      periodeTahun: number;
      tanggalLapor: Date;
      statusHonor: string;
    }[];
    evaluasiKasus: { id: string; statusMediasi: string }[];
  },
  periode?: { minggu: number; tahun: number },
): ModuleKpiResult {
  const laporan = input.laporanMingguan.filter(
    (item) =>
      isStatusHonor(item.statusHonor) &&
      item.tanggalLapor.getTime() <= Date.now() &&
      (!periode ||
        (item.periodeMinggu === periode.minggu &&
          item.periodeTahun === periode.tahun)),
  );
  const evaluasiMenungguPusat = input.evaluasiKasus.filter(
    (item) => item.statusMediasi === "MENUNGGU_PUSAT",
  ).length;

  return result("wajibKhidmah", [
    { id: "laporan", label: "Laporan Minggu", value: laporan.length },
    {
      id: "evaluasi",
      label: "Evaluasi Menunggu Pusat",
      value: evaluasiMenungguPusat,
    },
    {
      id: "honor",
      label: "Honor Tidak Sesuai",
      value: laporan.filter((item) => item.statusHonor === "BELUM").length,
    },
  ]);
}

// KPI Safari: jumlah delegasi safari dan jumlah approval jurnal yang belum disetujui.
export function calculateSafariKpi(input: {
  delegasiSafari: { id: string; status: string }[];
  approvalJurnal: { id: string; delegasiId: string; isApproved: boolean }[];
}): ModuleKpiResult {
  const pendingApproval = input.approvalJurnal.filter(
    (approval) => !approval.isApproved,
  ).length;

  return result("safari", [
    {
      id: "delegasi",
      label: "Delegasi Safari",
      value: input.delegasiSafari.length,
    },
    {
      id: "jurnalPending",
      label: "Jurnal Pending Approval",
      value: pendingApproval,
    },
  ]);
}

// KPI Pesantren Ramadan: sekolah mitra, penugasan pengajar, dan laporan harian pengajar.
export function calculatePesantrenRamadanKpi(input: {
  sekolahMitra: { id: string; unitId: string | null }[];
  penugasanPesantren: { id: string; status: string }[];
  laporanHarianPengajar: { id: string; penugasanId: string }[];
}): ModuleKpiResult {
  const penugasanBerjalan = input.penugasanPesantren.filter(
    (item) => item.status === "BERJALAN",
  ).length;

  return result("pesantrenRamadan", [
    { id: "sekolah", label: "Sekolah Mitra", value: input.sekolahMitra.length },
    { id: "penugasan", label: "Penugasan Berjalan", value: penugasanBerjalan },
    {
      id: "laporan",
      label: "Laporan Harian Pengajar",
      value: input.laporanHarianPengajar.length,
    },
  ]);
}

// KPI Digital Falak: jadwal shalat dan penetapan awal bulan.
export function calculateFalakKpi(input: {
  jadwalShalat: { id: string; tanggal: Date }[];
  penetapanAwalBulan: { id: string; status: string }[];
}): ModuleKpiResult {
  return result("falak", [
    { id: "jadwal", label: "Jadwal Shalat", value: input.jadwalShalat.length },
    {
      id: "penetapan",
      label: "Penetapan Awal Bulan",
      value: input.penetapanAwalBulan.length,
    },
  ]);
}

// KPI CMS: jumlah artikel berstatus draft dan published.
export function calculateCmsKpi(input: {
  artikel: { id: string; status: string }[];
}): ModuleKpiResult {
  const artikel = input.artikel;
  const draft = artikel.filter((item) => item.status === "DRAFT").length;
  const published = artikel.filter(
    (item) => item.status === "PUBLISHED",
  ).length;

  return result("cms", [
    { id: "draft", label: "Draft", value: draft },
    { id: "published", label: "Published", value: published },
  ]);
}

// KPI Dakwah Digital: konten pending review dan published.
export function calculateDakwahDigitalKpi(input: {
  konten: { id: string; status: string }[];
}): ModuleKpiResult {
  const konten = input.konten;
  const pendingReview = konten.filter(
    (item) => item.status === "PENDING_REVIEW",
  ).length;
  const published = konten.filter((item) => item.status === "PUBLISHED").length;

  return result("dakwahDigital", [
    { id: "pending", label: "Pending Review", value: pendingReview },
    { id: "published", label: "Published", value: published },
  ]);
}

// KPI Daerah Binaan: jumlah wilayah binaan, wilayah lulus gradiasi, dan laporan bulanan.
export function calculateDaerahBinaanKpi(input: {
  daerahBinaan: { id: string; status: string }[];
  laporanBulanan: { id: string }[];
}): ModuleKpiResult {
  const daerah = input.daerahBinaan;
  const lulusGradsiasi = daerah.filter(
    (item) => item.status === "LULUS_GRADUASI",
  ).length;

  return result("daerahBinaan", [
    { id: "daerah", label: "Wilayah Binaan", value: daerah.length },
    { id: "lulus", label: "Lulus Gradsiasi", value: lulusGradsiasi },
    {
      id: "laporan",
      label: "Laporan Bulanan",
      value: input.laporanBulanan.length,
    },
  ]);
}
