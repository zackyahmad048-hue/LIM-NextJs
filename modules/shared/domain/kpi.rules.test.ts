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
  it("returns all-zero items for empty groups", () => {
    const result = calculatePersuratanKpi([]);

    expect(result.module).toBe("persuratan");
    expect(result.items).toHaveLength(3);
    for (const item of result.items) {
      expect(item.value).toBe(0);
    }
  });

  it("counts total, sent and pending letters", () => {
    const result = calculatePersuratanKpi([
      { status: "SENT", count: 2 },
      { status: "DIKETIK", count: 1 },
    ]);

    expect(result.items).toEqual([
      { id: "total", label: "Total Surat", value: 3 },
      { id: "sent", label: "Surat Terkirim", value: 2 },
      { id: "pending", label: "Surat Belum Terkirim", value: 1 },
    ]);
  });

  it("ignores letters with invalid status", () => {
    const result = calculatePersuratanKpi([{ status: "UNKNOWN_STATUS", count: 5 }]);

    expect(result.items[0].value).toBe(0);
    expect(result.items[1].value).toBe(0);
    expect(result.items[2].value).toBe(0);
  });
});

describe("calculateWajibKhidmahKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateWajibKhidmahKpi({
      laporanMinggu: 0,
      honorBelum: 0,
      evaluasiMenungguPusat: 0,
    });

    expect(result.module).toBe("wajibKhidmah");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("memetakan angka yang sudah difilter (periode/tanggal/honor) dari source", () => {
    const result = calculateWajibKhidmahKpi({
      laporanMinggu: 2,
      honorBelum: 1,
      evaluasiMenungguPusat: 3,
    });

    expect(result.items).toEqual([
      { id: "laporan", label: "Laporan Minggu", value: 2 },
      { id: "evaluasi", label: "Evaluasi Menunggu Pusat", value: 3 },
      { id: "honor", label: "Honor Tidak Sesuai", value: 1 },
    ]);
  });
});

describe("calculateSafariKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateSafariKpi({ delegasi: 0, jurnalPending: 0 });

    expect(result.module).toBe("safari");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts delegasi and pending jurnal approvals", () => {
    const result = calculateSafariKpi({ delegasi: 2, jurnalPending: 1 });

    expect(result.items[0].value).toBe(2);
    expect(result.items[1].value).toBe(1);
  });
});

describe("calculatePesantrenRamadanKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculatePesantrenRamadanKpi({
      sekolah: 0,
      penugasanBerjalan: 0,
      laporanHarian: 0,
    });

    expect(result.module).toBe("pesantrenRamadan");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });
});

describe("calculateFalakKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateFalakKpi({ jadwal: 0, penetapan: 0 });

    expect(result.module).toBe("falak");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });
});

describe("calculateCmsKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateCmsKpi({ draft: 0, published: 0 });

    expect(result.module).toBe("cms");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts draft and published articles", () => {
    const result = calculateCmsKpi({ draft: 1, published: 1 });

    expect(result.items[0].value).toBe(1);
    expect(result.items[1].value).toBe(1);
  });
});

describe("calculateDakwahDigitalKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateDakwahDigitalKpi({ pendingReview: 0, published: 0 });

    expect(result.module).toBe("dakwahDigital");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts pending review and published content", () => {
    const result = calculateDakwahDigitalKpi({ pendingReview: 1, published: 1 });

    expect(result.items[0].value).toBe(1);
    expect(result.items[1].value).toBe(1);
  });
});

describe("calculateDaerahBinaanKpi", () => {
  it("returns all-zero items for empty input", () => {
    const result = calculateDaerahBinaanKpi({
      total: 0,
      lulusGradsiasi: 0,
      laporanBulanan: 0,
    });

    expect(result.module).toBe("daerahBinaan");
    expect(result.items.every((item) => item.value === 0)).toBe(true);
  });

  it("counts wilayah binaan, lulus gradiasi, and laporan bulanan", () => {
    const result = calculateDaerahBinaanKpi({
      total: 2,
      lulusGradsiasi: 1,
      laporanBulanan: 2,
    });

    expect(result.items[0].value).toBe(2);
    expect(result.items[1].value).toBe(1);
    expect(result.items[2].value).toBe(2);
  });
});

describe("large dataset", () => {
  it("handles 1000+ items without losing counts", () => {
    const byStatus = [
      { status: "SENT" as const, count: 400 },
      { status: "DIKETIK" as const, count: 800 },
    ];

    const result = calculatePersuratanKpi(byStatus);

    expect(result.items[0].value).toBe(1200);
    expect(result.items[1].value).toBe(400);
    expect(result.items[2].value).toBe(800);
  });
});

describe("concurrent calls", () => {
  it("returns consistent results for repeated invocations", () => {
    const byStatus = [{ status: "SENT", count: 1 }];
    const first = calculatePersuratanKpi(byStatus);
    const second = calculatePersuratanKpi(byStatus);

    expect(second).toEqual(first);
  });
});
