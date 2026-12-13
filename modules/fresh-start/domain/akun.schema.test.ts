import { describe, it, expect } from "vitest";
import { simpanAkunSchema } from "./akun.schema";

const dasar = { nama: "Budi Santoso", email: "budi@lim.or.id" };

describe("akun.schema", () => {
  it("menerima owner tanpa panitia dan tanpa userId", () => {
    // Act
    const result = simpanAkunSchema.safeParse({ ...dasar, jenisAkun: "OWNER" });

    // Assert
    expect(result.success).toBe(true);
  });

  it("menolak owner yang membawa panitia", () => {
    // Act
    const result = simpanAkunSchema.safeParse({ ...dasar, jenisAkun: "OWNER", panitiaSafariDaerahId: "p1" });

    // Assert
    expect(result.success).toBe(false);
  });

  it("menerima panitia dengan panitia terpilih", () => {
    // Act
    const result = simpanAkunSchema.safeParse({ ...dasar, jenisAkun: "PANITIA_SAFARI_DAERAH", panitiaSafariDaerahId: "p1" });

    // Assert
    expect(result.success).toBe(true);
  });

  it("menolak panitia tanpa panitia terpilih", () => {
    // Act
    const result = simpanAkunSchema.safeParse({ ...dasar, jenisAkun: "PANITIA_SAFARI_DAERAH" });

    // Assert
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.flatten().fieldErrors.panitiaSafariDaerahId).toBeDefined();
  });

  it("menerima delegasi lengkap dengan userId, panitia, dan profil", () => {
    // Act
    const result = simpanAkunSchema.safeParse({
      ...dasar,
      userId: "user-1",
      jenisAkun: "DELEGASI_SAFARI_RAMADAN",
      panitiaSafariDaerahId: "p1",
      delegasiSafariRamadanId: "d1",
    });

    // Assert
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.userId).toBe("user-1");
  });

  it("menolak delegasi tanpa userId", () => {
    // Act
    const result = simpanAkunSchema.safeParse({
      ...dasar,
      jenisAkun: "DELEGASI_SAFARI_RAMADAN",
      panitiaSafariDaerahId: "p1",
      delegasiSafariRamadanId: "d1",
    });

    // Assert
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.flatten().fieldErrors.userId).toBeDefined();
  });

  it("menolak delegasi tanpa profil delegasi", () => {
    // Act
    const result = simpanAkunSchema.safeParse({
      ...dasar,
      userId: "user-1",
      jenisAkun: "DELEGASI_SAFARI_RAMADAN",
      panitiaSafariDaerahId: "p1",
    });

    // Assert
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.flatten().fieldErrors.delegasiSafariRamadanId).toBeDefined();
  });
});
