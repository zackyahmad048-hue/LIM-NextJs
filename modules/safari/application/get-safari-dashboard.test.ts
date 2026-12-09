// modules/safari/application/get-safari-dashboard.test.ts
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { getSafariDashboardData } from "./get-safari-dashboard";
import { prisma } from "@/lib/prisma";
import type { DashboardActor } from "@/modules/shared/application/shared-types";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    delegasiSafari: { count: vi.fn() },
    titikMukim: { count: vi.fn() },
    titikDakwah: { count: vi.fn() },
    laporan5: { count: vi.fn() },
    jurnalHarianSafari: { count: vi.fn() },
    approvalJurnal: { count: vi.fn() },
    basecamp: { count: vi.fn() },
  },
}));

type CountFn = ReturnType<typeof vi.fn>;
const mockPrisma = prisma as unknown as Record<
  string,
  { count: CountFn }
>;

const actor: DashboardActor = { id: "u1", role: "ADMIN_BIDANG_SAFARI" };

describe("getSafariDashboardData", () => {
  beforeEach(() => {
    mockPrisma.delegasiSafari.count.mockResolvedValue(7);
    mockPrisma.titikMukim.count.mockResolvedValue(3);
    mockPrisma.titikDakwah.count.mockResolvedValue(2);
    mockPrisma.laporan5.count.mockResolvedValue(4);
    mockPrisma.jurnalHarianSafari.count.mockResolvedValue(1);
    mockPrisma.approvalJurnal.count.mockResolvedValue(9);
    mockPrisma.basecamp.count.mockResolvedValue(5);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("menghitung tiap entitas sekali dan memakai hasil yang sama untuk cards dan summary", async () => {
    // Act
    const result = await getSafariDashboardData(actor);

    // Assert: count summary tidak mengulang count cards
    expect(mockPrisma.delegasiSafari.count).toHaveBeenCalledTimes(1);
    expect(mockPrisma.titikMukim.count).toHaveBeenCalledTimes(1);
    expect(mockPrisma.titikDakwah.count).toHaveBeenCalledTimes(1);
    expect(mockPrisma.jurnalHarianSafari.count).toHaveBeenCalledTimes(1);

    expect(result.summary).toEqual({
      totalDelegasi: 7,
      totalTitikMukim: 3,
      totalTitikDakwah: 2,
      totalLaporan5: 4,
      jurnalPendingApproval: 9,
      jurnalToday: 1,
    });
    expect(result.cards).toContainEqual(
      expect.objectContaining({ title: "Delegasi", value: 7 }),
    );
    expect(result.cards).toContainEqual(
      expect.objectContaining({ title: "Titik Dakwah", value: 2 }),
    );
  });
});
