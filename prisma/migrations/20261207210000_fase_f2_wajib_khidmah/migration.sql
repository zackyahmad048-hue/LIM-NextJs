-- Fase F2 Wajib Khidmah (K2 jenis keahlian, K5 jadwal per tahun ajaran, mandat pengawas).

-- CreateEnum
CREATE TYPE "public"."JenisKeahlian" AS ENUM ('SALAF', 'MODERN', 'LAINNYA');

-- PermohonanGuruBantu: jenis keahlian calon guru.
-- Backfill baris lama sebagai LAINNYA lalu buang default agar pengisian tetap wajib di aplikasi.
ALTER TABLE "public"."PermohonanGuruBantu"
  ADD COLUMN "jenisKeahlian" "public"."JenisKeahlian" NOT NULL DEFAULT 'LAINNYA';
ALTER TABLE "public"."PermohonanGuruBantu"
  ALTER COLUMN "jenisKeahlian" DROP DEFAULT;

-- PermohonanGuruBantu: kaitan ke tahun ajaran.
ALTER TABLE "public"."PermohonanGuruBantu" ADD COLUMN "tahunAjaranId" TEXT;
CREATE INDEX "PermohonanGuruBantu_tahunAjaranId_idx" ON "public"."PermohonanGuruBantu"("tahunAjaranId");
ALTER TABLE "public"."PermohonanGuruBantu"
  ADD CONSTRAINT "PermohonanGuruBantu_tahunAjaranId_fkey"
  FOREIGN KEY ("tahunAjaranId") REFERENCES "public"."TahunAjaran"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

-- TahunAjaran: jadwal pendaftaran & seleksi lembaga (K5).
ALTER TABLE "public"."TahunAjaran"
  ADD COLUMN "tanggalBukaPendaftaran" TIMESTAMP(3),
  ADD COLUMN "tanggalTutupPendaftaran" TIMESTAMP(3),
  ADD COLUMN "tanggalSeleksiLembaga" TIMESTAMP(3);

-- Penugasan: seleksi & mandat pengawas PW/PC.
ALTER TABLE "public"."Penugasan"
  ADD COLUMN "tanggalSeleksi" TIMESTAMP(3),
  ADD COLUMN "mandatPengawasId" TEXT;
CREATE INDEX "Penugasan_mandatPengawasId_idx" ON "public"."Penugasan"("mandatPengawasId");
ALTER TABLE "public"."Penugasan"
  ADD CONSTRAINT "Penugasan_mandatPengawasId_fkey"
  FOREIGN KEY ("mandatPengawasId") REFERENCES "public"."User"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;
