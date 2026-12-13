// modules/fresh-start/application/jurnal-service.test.ts
import { describe, it, expect, vi } from "vitest";
import { getRingkasanSafari, listKepanitiaanRingkasan, listSemuaJurnal, listJurnalDelegasi } from "./jurnal-service";
import type { FreshDb } from "@/modules/fresh-start/infrastructure/fresh-actor";

describe("getRingkasanSafari", () => {
  it("menghitung delegasi, titik dakwah unik, kepanitiaan, dan jurnal masuk", async () => {
    // Arrange — db suntikan palsu (bukan Prisma asli)
    const db = {
      delegasiSafariRamadan: {
        count: vi.fn(async () => 4),
        findMany: vi.fn(async () => [{ titikDakwah: "Masjid A" }, { titikDakwah: "Masjid B" }]),
      },
      panitiaSafariDaerah: { count: vi.fn(async () => 130) },
      jurnalHarianSafariRamadan: { count: vi.fn(async () => 7) },
    } as unknown as FreshDb;

    // Act
    const result = await getRingkasanSafari(db);

    // Assert
    expect(result).toEqual({ delegasi: 4, titikDakwah: 2, kepanitiaan: 130, jurnalMasuk: 7 });
  });

  it("mengagregasi delegasi, jurnal, dan laporan per kepanitiaan", async () => {
    // Arrange
    const grup = (rows: Array<{ panitiaSafariDaerahId: string; _count: { _all: number } }>) => vi.fn(async () => rows);
    const db = {
      panitiaSafariDaerah: {
        findMany: vi.fn(async () => [
          { id: "p1", kodeIndeks: "PW.I", nama: "Jawa Timur" },
          { id: "p2", kodeIndeks: "PW.II", nama: "Jawa Tengah" },
        ]),
      },
      delegasiSafariRamadan: {
        findMany: vi.fn(async () => [
          { id: "d1", panitiaSafariDaerahId: "p1" },
          { id: "d2", panitiaSafariDaerahId: "p1" },
        ]),
      },
      jurnalHarianSafariRamadan: {
        findMany: vi.fn(async () => [{ delegasiId: "d1" }, { delegasiId: "d1" }, { delegasiId: "asing" }]),
      },
      laporanSafariI: { groupBy: grup([{ panitiaSafariDaerahId: "p1", _count: { _all: 2 } }]) },
      laporanSafariII: { groupBy: grup([]) },
      laporanSafariIII: { groupBy: grup([{ panitiaSafariDaerahId: "p2", _count: { _all: 1 } }]) },
      laporanSafariIV: { groupBy: grup([]) },
      laporanSafariV: { groupBy: grup([]) },
    } as unknown as FreshDb;

    // Act
    const result = await listKepanitiaanRingkasan(db);

    // Assert
    expect(result).toEqual([
      { id: "p1", kodeIndeks: "PW.I", nama: "Jawa Timur", jumlahDelegasi: 2, jurnalMasuk: 2, laporanMasuk: 2, belumMengisiLaporan: false },
      { id: "p2", kodeIndeks: "PW.II", nama: "Jawa Tengah", jumlahDelegasi: 0, jurnalMasuk: 0, laporanMasuk: 1, belumMengisiLaporan: false },
    ]);
  });

  it("listSemuaJurnal meringkas kegiatan dan kendala per entri", async () => {
    // Arrange
    const db = {
      jurnalHarianSafariRamadan: {
        findMany: vi.fn(async () => [
          {
            id: "j1", delegasiId: "d1", tanggal: new Date("2026-12-10T00:00:00.000Z"),
            kultumDilaksanakan: true, kultumIsi: "Tausiyah", kultumJumlahJamaah: 12, muasyarohDilaksanakan: false, muasyarohCatatan: null,
            imamSubuh: true, imamDzuhur: false, imamAshar: false, imamMaghrib: true, imamIsya: false,
            imamTarawihDilaksanakan: false, mengajarTpqDilaksanakan: true, pelajaranTpq: "Aqidah", jumlahSantriTpq: 5,
            ngajiKupingDilaksanakan: false, kuliahSubuhDilaksanakan: false,
            ziarahMakamDilaksanakan: false, baktiSosialDilaksanakan: false,
            kegiatanPositifLain: "Gotong royong", adaKendala: true, kendalaCatatan: "Hujan",
          },
        ]),
      },
    } as unknown as FreshDb;

    // Act
    const result = await listSemuaJurnal(db);

    // Assert
    expect(result[0].ringkasan).toBe("Kultum · Imam Shubuh, Maghrib · TPQ · Positif: Gotong royong · Kendala: Hujan");
    expect(result[0].rincian).toContainEqual({ label: "Kultum", isi: "Tausiyah · 12 jamaah" });
    expect(result[0].rincian).toContainEqual({ label: "Mengajar TPQ", isi: "Aqidah · 5 santri" });
    expect(result[0].tanggal).toBe("2026-12-10T00:00:00.000Z");
  });

  it("listJurnalDelegasi memfilter delegasi itu saja dengan batas 30", async () => {
    // Arrange
    const findMany = vi.fn(async (...args: unknown[]) => { void args; return [] });
    const db = { jurnalHarianSafariRamadan: { findMany } } as unknown as FreshDb;

    // Act
    await listJurnalDelegasi("d9", db);

    // Assert
    const args = findMany.mock.calls[0][0] as unknown as { where: Record<string, unknown>; take?: number };
    expect(args.where).toEqual({ delegasiId: "d9" });
    expect(args.take).toBe(30);
  });
});
