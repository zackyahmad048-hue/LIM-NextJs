// modules/fresh-start/domain/jurnal.schema.test.ts
import { describe, it, expect } from "vitest";
import { jurnalSchema, jurnalDariFormData, profilDelegasiSchema } from "./jurnal.schema";

function formDataContoh() {
  const fd = new FormData();
  fd.set("tanggal", "2026-12-10");
  fd.set("delegasiId", "delegasi-1");
  fd.set("kultum.dilaksanakan", "on");
  fd.set("kultum.isi", "Tausiyah");
  fd.set("kultum.jumlahJamaah", "12");
  fd.set("imam.subuh", "on");
  fd.set("tpq.jumlahSantri", "5");
  fd.set("kegiatanPositifLain", "Gotong royong");
  fd.set("kendala.catatan", "Hujan deras");
  fd.set("catatanUmum", "Lancar");
  return Object.fromEntries(fd);
}

describe("jurnalDariFormData + jurnalSchema", () => {
  it("mengubah FormData browser menjadi jurnal valid (checkbox absen=false, angka string, kendala terderivasi)", () => {
    // Act
    const input = jurnalDariFormData(formDataContoh());
    const result = jurnalSchema.safeParse({ ...input.jurnal, delegasiId: input.delegasiId, tanggal: input.tanggal });

    // Assert
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.kultum.jumlahJamaah).toBe(12);
      expect(result.data.imam.dzuhur).toBe(false);
      expect(result.data.kendala.ada).toBe(true);
      expect(result.data.ngajiKuping.dilaksanakan).toBe(false);
    }
  });

  it("menolak bila input tanpa checklist kosong (kegiatan positif/kendala/catatan wajib)", () => {
    // Arrange
    const fd = formDataContoh();
    delete fd["kegiatanPositifLain"];
    delete fd["catatanUmum"];

    // Act
    const input = jurnalDariFormData(fd);
    const result = jurnalSchema.safeParse({ ...input.jurnal, delegasiId: input.delegasiId, tanggal: input.tanggal });

    // Assert
    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((i) => i.path.join("."));
      expect(paths).toContain("kegiatanPositifLain");
      expect(paths).toContain("catatanUmum");
    }
  });

  it("menolak bila kegiatan dilaksanakan tanpa isian wajibnya", () => {
    // Arrange
    const fd = formDataContoh();
    delete fd["kultum.isi"];

    // Act
    const input = jurnalDariFormData(fd);
    const result = jurnalSchema.safeParse({ ...input.jurnal, delegasiId: input.delegasiId, tanggal: input.tanggal });

    // Assert
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.join(".") === "kultum.isi")).toBe(true);
    }
  });
});

describe("profilDelegasiSchema", () => {
  const profilLengkap = {
    namaDelegasi: "aHMAD sANTOSO",
    panitiaSafariDaerahId: "panitia-1",
    asalDaerah: "Kediri",
    jenisPondok: "INDUK",
    himpunanPelajar: "pphmc",
    kamar: "a3",
    titikDakwah: "Masjid Nurul Huda",
    titikMukim: "Rumah mediator",
    dusun: "Krajan",
    rtRw: "01/02",
    desa: "Sumberjo",
    kecamatan: "Sumber",
    kabupatenKota: "Kediri",
    namaMediator: "Bapak Sari",
  };

  it("Sentence Case nama, UPPERCASE himpunan & kamar", () => {
    const result = profilDelegasiSchema.safeParse(profilLengkap);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.namaDelegasi).toBe("Ahmad santoso");
      expect(result.data.himpunanPelajar).toBe("PPHMC");
      expect(result.data.kamar).toBe("A3");
    }
  });

  it("pondok induk wajib himpunan; unit wajib memilih unit valid", () => {
    expect(profilDelegasiSchema.safeParse({ ...profilLengkap, himpunanPelajar: "" }).success).toBe(false);
    expect(
      profilDelegasiSchema.safeParse({ ...profilLengkap, jenisPondok: "UNIT", himpunanPelajar: "", unitPondok: "PPMQ" }).success,
    ).toBe(true);
    expect(
      profilDelegasiSchema.safeParse({ ...profilLengkap, jenisPondok: "UNIT", himpunanPelajar: "", unitPondok: "PP XXX" }).success,
    ).toBe(false);
  });
});
