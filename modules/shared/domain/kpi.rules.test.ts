// modules/shared/domain/kpi.rules.test.ts
import { describe, it, expect } from "vitest";
import {
  calculatePersuratanKpi,
  calculateWajibKhidmahKpi,
  calculateSafariKpi,
  calculatePesantrenRamadanKpi,
  calculateFalakKpi,
  calculateCmsKpi,
  calculateDakwahDigitalKpi,
  calculateDaerahBinaanKpi,
} from "./kpi.rules";

describe("calculatePersuratanKpi", () => {
  it("returns all-zero items for empty letters", () => {
    const result = calculatePersuratanKpi([]);

    expect(result.module).toBe("persuratan");
    expect(result.items).toHaveLength(3);
    for (const item of result.items) {
      expect(item.value).toBe(0);
    }
  });

  it("counts total, sent and pending letters", () => {
    const result = calculatePersuratanKpi([
      { id: "l1", status: "SENT" },
      { id: "l2", status: "SENT" },
      { id: "l3", status: "DIKETIK" },
    ]);

    expect(result.items).toEqual([
      { id: "total", label: "Total Surat", value: 3 },
      { id: "sent", label: "Surat Terkirim", value: 2 },
      { id: "pending", label: "Surat Belum Terkirim", value: 1 },
    ]);
  });

  it("ignores letters with invalid status", () => {
    const result = calculatePersuratanKpi([
      { id: "l1", status: "UNKNOWN_STATUS" },
    ]);

    expect(result.items[0].value).toBe(0);
    expect(result.items[1].value).toBe(0);
    expect(result.items[2].value).toBe(0);
  });
});

describe("calculateWajibKhidmahKpi", () => {
  const laporan = (
    overrides: Partial<{
      periodeMinggu: number;
      periodeTahun: number;
      statusHonor: string;
      tanggalLapor: Date;
    }> = {},
  ) => ({
    id: "laporan-1",
    periodeMinggu: 1,
    periodeTahun: 2026,
    tanggalLapor: new Date("2026-07-06T00:00:00.000Z"),
    statusHonor: "BELUM",
    ...overrides,
  });

  it("returns all-zero items for empty input", () => {
    const result = calculateWajibKhidmahKpi({
      laporanMingguan: [],
      evaluasiKasus: [],
    });

    expect(result.module).toBe("wajibKhidmah");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts only evaluasi with statusMediasi MENUNGGU_PUSAT", () => {
    const result = calculateWajibKhidmahKpi({
      laporanMingguan: [],
      evaluasiKasus: [
        { id: "e1", statusMediasi: "MENUNGGU_PUSAT" },
        { id: "e2", statusMediasi: "MEDIASI_CABANG" },
        { id: "e3", statusMediasi: "SELESAI" },
      ],
    });

    expect(result.items[1]).toEqual({
      id: "evaluasi",
      label: "Evaluasi Menunggu Pusat",
      value: 1,
    });
  });

  it("filters laporan by periode (bulan/tahun berbeda diabaikan)", () => {
    const result = calculateWajibKhidmahKpi(
      {
        laporanMingguan: [laporan({ periodeMinggu: 2, periodeTahun: 2026 })],
        evaluasiKasus: [],
      },
      { minggu: 1, tahun: 2026 },
    );

    expect(result.items[0].value).toBe(0);
  });

  it("ignores laporan with future tanggalLapor", () => {
    const result = calculateWajibKhidmahKpi({
      laporanMingguan: [
        laporan({ tanggalLapor: new Date("2999-01-01T00:00:00.000Z") }),
      ],
      evaluasiKasus: [],
    });

    expect(result.items[0].value).toBe(0);
  });
});

describe("calculateSafariKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateSafariKpi({
      delegasiSafari: [],
      approvalJurnal: [],
    });

    expect(result.module).toBe("safari");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts delegasi and pending jurnal approvals", () => {
    const result = calculateSafariKpi({
      delegasiSafari: [
        { id: "d1", status: "AKTIF" },
        { id: "d2", status: "AKTIF" },
      ],
      approvalJurnal: [{ id: "a1", delegasiId: "d1", isApproved: false }],
    });

    expect(result.items[0].value).toBe(2);
    expect(result.items[1].value).toBe(1);
  });
});

describe("calculatePesantrenRamadanKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculatePesantrenRamadanKpi({
      sekolahMitra: [],
      penugasanPesantren: [],
      laporanHarianPengajar: [],
    });

    expect(result.module).toBe("pesantrenRamadan");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });
});

describe("calculateFalakKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateFalakKpi({
      jadwalShalat: [],
      penetapanAwalBulan: [],
    });

    expect(result.module).toBe("falak");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });
});

describe("calculateCmsKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateCmsKpi({ artikel: [] });

    expect(result.module).toBe("cms");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts draft and published articles, ignoring unknown status", () => {
    const result = calculateCmsKpi({
      artikel: [
        { id: "a1", status: "DRAFT" },
        { id: "a2", status: "PUBLISHED" },
        { id: "a3", status: "UNKNOWN_STATUS" },
      ],
    });

    expect(result.items[0].value).toBe(1);
    expect(result.items[1].value).toBe(1);
  });
});

describe("calculateDakwahDigitalKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateDakwahDigitalKpi({ konten: [] });

    expect(result.module).toBe("dakwahDigital");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts pending review and published content", () => {
    const result = calculateDakwahDigitalKpi({
      konten: [
        { id: "k1", status: "PENDING_REVIEW" },
        { id: "k2", status: "PUBLISHED" },
      ],
    });

    expect(result.items[0].value).toBe(1);
    expect(result.items[1].value).toBe(1);
  });
});

describe("calculateDaerahBinaanKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateDaerahBinaanKpi({
      daerahBinaan: [],
      laporanBulanan: [],
    });

    expect(result.module).toBe("daerahBinaan");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts wilayah binaan, lulus gradiasi, and laporan bulanan", () => {
    const result = calculateDaerahBinaanKpi({
      daerahBinaan: [
        { id: "b1", status: "AKTIF" },
        { id: "b2", status: "LULUS_GRADUASI" },
      ],
      laporanBulanan: [{ id: "lb1" }, { id: "lb2" }],
    });

    expect(result.items[0].value).toBe(2);
    expect(result.items[1].value).toBe(1);
    expect(result.items[2].value).toBe(2);
  });
});

describe("large dataset", () => {
  it("handles 1000+ items without losing counts", () => {
    const letters = Array.from({ length: 1200 }, (_, index) => ({
      id: `l-${index}`,
      status: index % 3 === 0 ? ("SENT" as const) : ("DIKETIK" as const),
    }));

    const result = calculatePersuratanKpi(letters);

    expect(result.items[0].value).toBe(1200);
    expect(result.items[1].value).toBe(400);
    expect(result.items[2].value).toBe(800);
  });
});

describe("concurrent calls", () => {
  it("returns consistent results for repeated invocations", () => {
    const letters = [{ id: "l1", status: "SENT" }];

    const first = calculatePersuratanKpi(letters);
    const second = calculatePersuratanKpi(letters);

    expect(second).toEqual(first);
  });
});
