// modules/fresh-start/application/laporan-service.test.ts
import { describe, it, expect, vi, afterEach } from "vitest";
import { saveLaporan1, saveLaporan2, findLaporan, listLaporan, listSemuaLaporan } from "./laporan-service";
import { freshPrisma } from "@/modules/fresh-start/infrastructure/fresh-prisma";
import type { LaporanInput } from "@/modules/fresh-start/domain/laporan.schema";

vi.mock("@/modules/fresh-start/infrastructure/fresh-prisma", () => {
  const model = () => ({ upsert: vi.fn(), findMany: vi.fn() });
  return {
    freshPrisma: {
      laporanSafariI: model(),
      laporanSafariII: model(),
      laporanSafariIII: model(),
      laporanSafariIV: model(),
      laporanSafariV: model(),
    },
  };
});

type ModelMock = { upsert: ReturnType<typeof vi.fn>; findMany: ReturnType<typeof vi.fn> };
const mockStore = freshPrisma as unknown as { laporanSafariI: ModelMock; laporanSafariII: ModelMock };
const mockI = mockStore.laporanSafariI;
const mockII = mockStore.laporanSafariII;

const input2: LaporanInput<2> = {
  panitiaSafariDaerahId: "panitia-a",
  periode: "1448H",
  status: "DRAFT",
  cekKegiatanDelegasi: undefined,
  konsumsi: undefined,
  kondisiEkonomiMasyarakat: undefined,
  sikapPerhatianPcPwHimasal: undefined,
  cekDataDelegasiDanMediator: undefined,
  sowanTokohMasyarakat: undefined,
};

const input1: LaporanInput<1> = {
  panitiaSafariDaerahId: "panitia-a",
  periode: "1448H",
  status: "DRAFT",
  jumlahDelegasiWajib: 1,
  jumlahDelegasiNonWajib: 0,
  jumlahDelegasiQodlo: 0,
  teknisPemberangkatan: undefined,
  lokasiSafariDakwah: undefined,
  titikDakwah: undefined,
  titikMukim: undefined,
  mckDanFasilitas: undefined,
};

describe("laporan-service", () => {
  afterEach(() => vi.clearAllMocks());

  it("saveLaporan1 mengisi createdById pada create (kolom NOT NULL di DB production)", async () => {
    // Arrange
    mockI.upsert.mockResolvedValue({ id: "lap-1" });

    // Act
    await saveLaporan1(input1, "user-1");

    // Assert
    const args = mockI.upsert.mock.calls[0][0] as {
      create: Record<string, unknown>;
      update: Record<string, unknown>;
    };
    expect(args.create.createdById).toBe("user-1");
    expect(args.update.createdById).toBeUndefined();
  });

  it("saveLaporan2 juga mengisi createdById pada create", async () => {
    // Arrange
    mockII.upsert.mockResolvedValue({ id: "lap-2" });

    // Act
    await saveLaporan2(input2, "user-2");

    // Assert
    const args = mockII.upsert.mock.calls[0][0] as {
      create: Record<string, unknown>;
      update: Record<string, unknown>;
    };
    expect(args.create.createdById).toBe("user-2");
    expect(args.update.createdById).toBeUndefined();
  });

  it("listLaporan mengambil nilai semua butir untuk tabel review", async () => {
    // Arrange
    mockI.findMany.mockResolvedValue([
      {
        id: "lap-1",
        periode: "1448H",
        status: "DIKIRIM",
        panitiaSafariDaerah: { id: "panitia-a", kodeIndeks: "PW.I", nama: "Jawa Timur" },
        jumlahDelegasiWajib: 12,
        teknisPemberangkatan: "Kereta pagi",
      },
    ]);

    // Act
    const rows = await listLaporan(1);

    // Assert
    expect(rows[0].nilai.jumlahDelegasiWajib).toBe(12);
    expect(rows[0].nilai.teknisPemberangkatan).toBe("Kereta pagi");
    expect(rows[0].nilai.lokasiSafariDakwah).toBeNull();
    const args = mockI.findMany.mock.calls[0][0] as { select: Record<string, unknown> };
    expect(args.select.jumlahDelegasiWajib).toBe(true);
  });

  it("findLaporan memetakan nilai butir ke detail review", async () => {
    // Arrange
    const updatedAt = new Date("2026-12-10T10:00:00Z");
    mockI.findMany.mockResolvedValue([
      {
        id: "lap-9",
        periode: "1448H",
        status: "DRAFT",
        updatedAt,
        panitiaSafariDaerah: { id: "panitia-b", kodeIndeks: "PC.I.1", nama: "Cabang A" },
        jumlahDelegasiQodlo: 2,
        titikMukim: "Balai desa",
      },
    ]);

    // Act
    const detail = await findLaporan(1, "1448H", "panitia-b");

    // Assert
    expect(detail?.nilai.jumlahDelegasiQodlo).toBe(2);
    expect(detail?.nilai.titikMukim).toBe("Balai desa");
    expect(detail?.updatedAt).toEqual(updatedAt);
  });

  it("listSemuaLaporan memetakan nomor model dan mengurutkan terbaru dulu", async () => {
    // Arrange
    const store = freshPrisma as unknown as Record<string, { findMany: ReturnType<typeof vi.fn> }>;
    const baris = (id: string, updatedAt: string) => ({
      id, periode: "1448H", status: "DIKIRIM", panitiaSafariDaerahId: "p1", updatedAt: new Date(updatedAt),
    });
    store.laporanSafariI.findMany.mockResolvedValue([baris("a", "2026-12-09T00:00:00.000Z")]);
    store.laporanSafariII.findMany.mockResolvedValue([baris("b", "2026-12-11T00:00:00.000Z")]);
    store.laporanSafariIII.findMany.mockResolvedValue([]);
    store.laporanSafariIV.findMany.mockResolvedValue([]);
    store.laporanSafariV.findMany.mockResolvedValue([]);

    // Act
    const result = await listSemuaLaporan();

    // Assert
    expect(result.map((r) => `${r.nomor}:${r.id}`)).toEqual(["2:b", "1:a"]);
    expect(result[0].updatedAt).toBe("2026-12-11T00:00:00.000Z");
  });

  it("findLaporan memfilter panitia bila diberikan (kunci komposit unik)", async () => {
    // Arrange
    mockI.findMany.mockResolvedValue([]);

    // Act
    await findLaporan(1, "1448H", "panitia-b");

    // Assert
    const args = mockI.findMany.mock.calls[0][0] as { where: Record<string, unknown> };
    expect(args.where).toEqual({ periode: "1448H", panitiaSafariDaerahId: "panitia-b" });
  });
});
