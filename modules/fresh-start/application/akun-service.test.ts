import { describe, it, expect, vi, afterEach } from "vitest";
import { simpanAkun, findAkunByUserId, resolveDelegasiIdByUserId } from "./akun-service";
import { freshPrisma } from "@/modules/fresh-start/infrastructure/fresh-prisma";
import type { SimpanAkunInput } from "@/modules/fresh-start/domain/akun.schema";
import type { FreshDb } from "@/modules/fresh-start/infrastructure/fresh-actor";

vi.mock("@/modules/fresh-start/infrastructure/fresh-prisma", () => ({
  freshPrisma: {
    akun: { findUnique: vi.fn(), upsert: vi.fn() },
    delegasiSafariRamadan: { findUnique: vi.fn() },
  },
}));

type ModelMock = { findUnique: ReturnType<typeof vi.fn>; upsert?: ReturnType<typeof vi.fn> };
const store = freshPrisma as unknown as { akun: ModelMock; delegasiSafariRamadan: ModelMock };
const db = freshPrisma as unknown as FreshDb;

const delegasiInput: SimpanAkunInput = {
  nama: "Budi Santoso",
  email: "budi@lim.or.id",
  userId: "user-1",
  jenisAkun: "DELEGASI_SAFARI_RAMADAN",
  panitiaSafariDaerahId: "p1",
  delegasiSafariRamadanId: "d1",
};

afterEach(() => {
  vi.clearAllMocks();
});

describe("akun-service", () => {
  it("simpanAkun delegasi menyimpan bila panitia input sama dengan panitia profil", async () => {
    // Arrange
    store.delegasiSafariRamadan.findUnique.mockResolvedValue({ panitiaSafariDaerahId: "p1" });
    store.akun.upsert!.mockResolvedValue({ id: "a1" });

    // Act
    await simpanAkun(delegasiInput, db);

    // Assert
    expect(store.delegasiSafariRamadan.findUnique).toHaveBeenCalledWith({
      where: { id: "d1" },
      select: { panitiaSafariDaerahId: true },
    });
    expect(store.akun.upsert).toHaveBeenCalledWith(expect.objectContaining({
      where: { email: "budi@lim.or.id" },
      create: delegasiInput,
    }));
  });

  it("simpanAkun delegasi menolak bila panitia input berbeda dari panitia profil", async () => {
    // Arrange
    store.delegasiSafariRamadan.findUnique.mockResolvedValue({ panitiaSafariDaerahId: "p2" });

    // Act & Assert
    await expect(simpanAkun(delegasiInput, db)).rejects.toThrow("Panitia akun delegasi harus sama dengan panitia profil delegasi.");
    expect(store.akun.upsert).not.toHaveBeenCalled();
  });

  it("simpanAkun delegasi menolak bila profil tidak ditemukan", async () => {
    // Arrange
    store.delegasiSafariRamadan.findUnique.mockResolvedValue(null);

    // Act & Assert
    await expect(simpanAkun(delegasiInput, db)).rejects.toThrow("Profil delegasi tidak ditemukan.");
    expect(store.akun.upsert).not.toHaveBeenCalled();
  });

  it("simpanAkun non-delegasi tidak memeriksa profil delegasi", async () => {
    // Arrange
    store.akun.upsert!.mockResolvedValue({ id: "a2" });

    // Act
    await simpanAkun({ ...delegasiInput, userId: null, jenisAkun: "PANITIA_SAFARI_DAERAH", delegasiSafariRamadanId: null }, db);

    // Assert
    expect(store.delegasiSafariRamadan.findUnique).not.toHaveBeenCalled();
    expect(store.akun.upsert).toHaveBeenCalled();
  });

  it("findAkunByUserId memangkas spasi userId sebelum mencari", async () => {
    // Arrange
    store.akun.findUnique.mockResolvedValue({ id: "a1", userId: "user-1" });

    // Act
    const result = await findAkunByUserId("  user-1  ", db);

    // Assert
    expect(store.akun.findUnique).toHaveBeenCalledWith(expect.objectContaining({ where: { userId: "user-1" } }));
    expect(result?.userId).toBe("user-1");
  });

  it("resolveDelegasiIdByUserId mengembalikan profil untuk akun delegasi", async () => {
    // Arrange
    store.akun.findUnique.mockResolvedValue({ jenisAkun: "DELEGASI_SAFARI_RAMADAN", delegasiSafariRamadanId: "d1" });

    // Act & Assert
    await expect(resolveDelegasiIdByUserId("user-1", db)).resolves.toBe("d1");
  });

  it("resolveDelegasiIdByUserId mengembalikan null untuk akun non-delegasi", async () => {
    // Arrange
    store.akun.findUnique.mockResolvedValue({ jenisAkun: "PANITIA_SAFARI_DAERAH", delegasiSafariRamadanId: null });

    // Act & Assert
    await expect(resolveDelegasiIdByUserId("user-1", db)).resolves.toBeNull();
  });

  it("resolveDelegasiIdByUserId mengembalikan null bila akun tidak ada", async () => {
    // Arrange
    store.akun.findUnique.mockResolvedValue(null);

    // Act & Assert
    await expect(resolveDelegasiIdByUserId("user-404", db)).resolves.toBeNull();
  });
});
