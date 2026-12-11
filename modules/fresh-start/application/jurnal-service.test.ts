// modules/fresh-start/application/jurnal-service.test.ts
import { describe, it, expect, vi } from "vitest";
import { getRingkasanSafari } from "./jurnal-service";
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
});
