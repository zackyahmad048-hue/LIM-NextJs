// modules/safari/application/get-safari-dashboard.test.ts
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { getSafariDashboardData } from "./get-safari-dashboard";
import { prisma } from "@/lib/prisma";
import type { DashboardActor } from "@/modules/shared/application/shared-types";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    delegasiSafari: { count: vi.fn() },
    jurnalHarianSafari: { count: vi.fn() },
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
    mockPrisma.jurnalHarianSafari.count.mockResolvedValue(1);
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
    expect(mockPrisma.jurnalHarianSafari.count).toHaveBeenCalledTimes(1);

    expect(result.summary).toEqual({
      totalDelegasi: 7,
      jurnalToday: 1,
    });
    expect(result.cards).toContainEqual(
      expect.objectContaining({ title: "Delegasi", value: 7 }),
    );
  });
});
