import { describe, it, expect } from "vitest";
import { simpanFlowSchema, simpanMatrixSchema } from "./pengaturan.schema";

describe("pengaturan.schema", () => {
  it("menerima setelan matrix yang valid", () => {
    const result = simpanMatrixSchema.safeParse({
      modul: "safari",
      role: "PW",
      aksi: ["read", "approve"],
      cakupan: "pw",
      aktif: true,
    });
    expect(result.success).toBe(true);
  });

  it("menolak modul, role, aksi, dan cakupan di luar daftar dikenal", () => {
    const base = { modul: "safari", role: "PW", aksi: ["read"], cakupan: "pw", aktif: true };
    expect(simpanMatrixSchema.safeParse({ ...base, modul: "tidak-ada" }).success).toBe(false);
    expect(simpanMatrixSchema.safeParse({ ...base, role: "SUPERUSER" }).success).toBe(false);
    expect(simpanMatrixSchema.safeParse({ ...base, aksi: ["terbang"] }).success).toBe(false);
    expect(simpanMatrixSchema.safeParse({ ...base, cakupan: "bebas" }).success).toBe(false);
  });

  it("menolak aksi kosong", () => {
    const result = simpanMatrixSchema.safeParse({ modul: "safari", role: "PW", aksi: [], cakupan: "pw" });
    expect(result.success).toBe(false);
  });

  it("menerima setelan flow yang valid dan menolak tahap kosong", () => {
    const valid = simpanFlowSchema.safeParse({
      modul: "safari",
      tahap: "laporan-dikirim",
      role: "OWNER",
      aksi: ["approve"],
      aktif: true,
    });
    expect(valid.success).toBe(true);
    expect(
      simpanFlowSchema.safeParse({ modul: "safari", tahap: "  ", role: "OWNER", aksi: ["approve"] }).success
    ).toBe(false);
  });
});
