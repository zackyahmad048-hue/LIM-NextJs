// modules/fresh-start/presentation/actions/kirim-laporan.action.test.ts
import { describe, it, expect, vi, afterEach } from "vitest";
import { kirimLaporanAction } from "./kirim-laporan.action";
import { freshPrisma } from "@/modules/fresh-start/infrastructure/fresh-prisma";

vi.mock("@/lib/auth", () => ({
  getSession: vi.fn(async () => ({
    user: { id: "u1", role: "PANITIA_SAFARI_DAERAH", email: "a@lim.or.id" },
  })),
}));

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

vi.mock("@/modules/fresh-start/application/panitia-akses", () => ({
  panitiaYangBolehDiisi: vi.fn(async () => true),
}));

vi.mock("@/modules/fresh-start/application/audit-service", () => ({
  catatAudit: vi.fn(async () => ({})),
}));

vi.mock("@/modules/fresh-start/infrastructure/fresh-prisma", () => {
  const model = () => ({ findFirst: vi.fn(), findMany: vi.fn(), update: vi.fn() });
  const models = {
    laporanSafariI: model(),
    laporanSafariII: model(),
    laporanSafariIII: model(),
    laporanSafariIV: model(),
    laporanSafariV: model(),
  };
  const tx = { ...models, $executeRaw: vi.fn(async () => []) };
  return {
    freshPrisma: {
      ...models,
      $executeRaw: vi.fn(async () => []),
      $transaction: vi.fn(async (cb: (tx: unknown) => Promise<unknown>) => cb(tx)),
    },
  };
});

type ModelMock = {
  findFirst: ReturnType<typeof vi.fn>;
  findMany: ReturnType<typeof vi.fn>;
  update: ReturnType<typeof vi.fn>;
};
const mockI = (freshPrisma as unknown as { laporanSafariI: ModelMock }).laporanSafariI;

describe("kirimLaporanAction", () => {
  afterEach(() => vi.clearAllMocks());

  it("hanya mengirim laporan milik panitia yang diminta, bukan laporan periode yang sama dari panitia lain", async () => {
    // Arrange
    mockI.findFirst.mockResolvedValue({
      id: "lap-b",
      status: "DRAFT",
      panitiaSafariDaerahId: "panitia-b",
    });
    mockI.update.mockResolvedValue({});

    // Act
    const result = await kirimLaporanAction(1, "panitia-b", "1448H", { ok: false, message: "" });

    // Assert
    expect(result.ok).toBe(true);
    const findArgs = mockI.findFirst.mock.calls[0][0] as { where: Record<string, unknown> };
    expect(findArgs.where).toEqual({ panitiaSafariDaerahId: "panitia-b", periode: "1448H" });
    const updateArgs = mockI.update.mock.calls[0][0] as {
      where: { id: string };
      data: { status: string };
    };
    expect(updateArgs.where.id).toBe("lap-b");
    expect(updateArgs.data.status).toBe("DIKIRIM");
  });
});
