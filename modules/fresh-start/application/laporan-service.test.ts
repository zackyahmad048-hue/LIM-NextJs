// modules/fresh-start/application/laporan-service.test.ts
import { describe, it, expect, vi, afterEach } from "vitest";
import { saveLaporan1, findLaporan } from "./laporan-service";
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
const mockI = (freshPrisma as unknown as { laporanSafariI: ModelMock }).laporanSafariI;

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
