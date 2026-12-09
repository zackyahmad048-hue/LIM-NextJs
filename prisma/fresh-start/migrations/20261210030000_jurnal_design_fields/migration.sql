-- Rancangan E-Jurnal Owner: profil delegasi lengkap + komplemen jurnal
-- (Ngaji Kuping, Kegiatan Positif Lain, Catatan umum). Aditif & nullable.

CREATE TYPE "JenisPondok" AS ENUM ('INDUK', 'UNIT');

ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "asalDaerah" TEXT;
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "jenisPondok" "JenisPondok";
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "himpunanPelajar" TEXT;
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "unitPondok" TEXT;
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "kamar" TEXT;
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "dusun" TEXT;
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "rtRw" TEXT;
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "desa" TEXT;
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "kecamatan" TEXT;
ALTER TABLE "DelegasiSafariRamadan" ADD COLUMN IF NOT EXISTS "kabupatenKota" TEXT;

ALTER TABLE "JurnalHarianSafariRamadan" ADD COLUMN IF NOT EXISTS "ngajiKupingDilaksanakan" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "JurnalHarianSafariRamadan" ADD COLUMN IF NOT EXISTS "ngajiKupingMateri" TEXT;
ALTER TABLE "JurnalHarianSafariRamadan" ADD COLUMN IF NOT EXISTS "kegiatanPositifLain" TEXT;
ALTER TABLE "JurnalHarianSafariRamadan" ADD COLUMN IF NOT EXISTS "catatanUmum" TEXT;
