-- Model Basecamp fresh-start dengan FK ke PanitiaSafariDaerah (keputusan Owner).
-- RLS mengikuti pola tabel lain: pengelola semua, selain itu hanya panitia sendiri.
-- Prasyarat: fungsi fresh_is_pengelola()/fresh_own_panitia_id() dan role
-- lim_fresh_app sudah ada (dari migrasi RLS sebelumnya / pembuatan role Neon).

CREATE TYPE "StatusBasecamp" AS ENUM ('AKTIF', 'TIDAK_AKTIF', 'DISELESAI');

CREATE TABLE "Basecamp" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "provinsi" TEXT NOT NULL,
    "kabupaten" TEXT NOT NULL,
    "kecamatan" TEXT NOT NULL,
    "dusun" TEXT,
    "kapasitas" INTEGER NOT NULL DEFAULT 1,
    "penanggungJawab" TEXT,
    "noHp" TEXT,
    "status" "StatusBasecamp" NOT NULL DEFAULT 'AKTIF',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Basecamp_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Basecamp_panitiaSafariDaerahId_idx" ON "Basecamp"("panitiaSafariDaerahId");
CREATE INDEX "Basecamp_provinsi_kabupaten_idx" ON "Basecamp"("provinsi", "kabupaten");

ALTER TABLE "Basecamp" ADD CONSTRAINT "Basecamp_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

GRANT SELECT, INSERT, UPDATE, DELETE ON "Basecamp" TO lim_fresh_app;

ALTER TABLE "Basecamp" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Basecamp" FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "basecamp_self_or_pengelola" ON "Basecamp";
CREATE POLICY "basecamp_self_or_pengelola" ON "Basecamp"
  FOR ALL
  USING (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id())
  WITH CHECK (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id());
