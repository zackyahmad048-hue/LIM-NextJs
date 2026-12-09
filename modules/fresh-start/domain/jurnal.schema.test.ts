// modules/fresh-start/domain/jurnal.schema.test.ts
import { describe, it, expect } from "vitest";
import { jurnalSchema, jurnalDariFormData, delegasiBaruSchema } from "./jurnal.schema";

describe("jurnalDariFormData", () => {
  it("mengubah FormData browser (kunci bertitik, checkbox on/absen, angka string) menjadi objek valid", () => {
    // Arrange — persis seperti submit JurnalForm: checkbox tak dicentang absen dari FormData
    const fd = new FormData();
    fd.set("tanggal", "2026-12-10");
    fd.set("delegasiId", "delegasi-1");
    fd.set("kultum.dilaksanakan", "on");
    fd.set("kultum.isi", "Tausiyah");
    fd.set("kultum.jumlahJamaah", "12");
    fd.set("kultum.catatan", "");
    fd.set("imam.subuh", "on");
    fd.set("tpq.jumlahSantri", "5");

    // Act
    const result = jurnalSchema.safeParse(jurnalDariFormData(Object.fromEntries(fd)));

    // Assert
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.kultum).toEqual({
        dilaksanakan: true,
        isi: "Tausiyah",
        jumlahJamaah: 12,
        catatan: undefined,
      });
      expect(result.data.imam.subuh).toBe(true);
      expect(result.data.imam.dzuhur).toBe(false);
      expect(result.data.tpq.jumlahSantri).toBe(5);
      expect(result.data.kendala.ada).toBe(false);
    }
  });

  it("menolak delegasi kosong", () => {
    const fd = new FormData();
    fd.set("tanggal", "2026-12-10");

    const result = jurnalSchema.safeParse(jurnalDariFormData(Object.fromEntries(fd)));

    expect(result.success).toBe(false);
  });
});

describe("delegasiBaruSchema", () => {
  it("menerima input delegasi lengkap dan menolak yang kurang", () => {
    expect(
      delegasiBaruSchema.safeParse({
        namaDelegasi: "Ahmad",
        panitiaSafariDaerahId: "panitia-1",
        titikDakwah: "Masjid Nurul Huda",
        titikMukim: "Rumah Mediator",
        namaMediator: "Bapak Sari",
      }).success,
    ).toBe(true);
    expect(delegasiBaruSchema.safeParse({ namaDelegasi: "Ahmad" }).success).toBe(false);
  });
});
