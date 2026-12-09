-- Reconcile F5 schema with prisma/schema.prisma.
-- The F5 migration still targeted TitikSafari; the final schema splits it into
-- TitikMukim + TitikDakwah and adds Laporan5. DBs that were `db push`ed already
-- match the final schema, so every statement below is guarded to be a no-op there.

-- Refuse to drop delegation data silently: TitikSafari must be empty first.
DO $$
BEGIN
  IF to_regclass('public."TitikSafari"') IS NOT NULL THEN
    IF EXISTS (SELECT 1 FROM "TitikSafari") THEN
      RAISE EXCEPTION 'TitikSafari berisi data; pindahkan ke TitikMukim/TitikDakwah sebelum migrasi ini';
    END IF;
  END IF;
END $$;

DO $$ BEGIN
  CREATE TYPE "TipeDakwah" AS ENUM ('MASJID', 'MUSHOLA', 'LANGGAR', 'LAINNYA');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "StatusLaporan5" AS ENUM ('DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- DelegasiSafari: titikId -> titikMukimId + titikDakwahId
ALTER TABLE "DelegasiSafari" DROP COLUMN IF EXISTS "titikId";
ALTER TABLE "DelegasiSafari" ADD COLUMN IF NOT EXISTS "titikMukimId" TEXT;
ALTER TABLE "DelegasiSafari" ADD COLUMN IF NOT EXISTS "titikDakwahId" TEXT;

-- Empty tables get the NOT NULL the schema expects; drifted rows keep the columns
-- nullable instead of failing the deploy.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM "DelegasiSafari" WHERE "titikMukimId" IS NULL) THEN
    ALTER TABLE "DelegasiSafari" ALTER COLUMN "titikMukimId" SET NOT NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM "DelegasiSafari" WHERE "titikDakwahId" IS NULL) THEN
    ALTER TABLE "DelegasiSafari" ALTER COLUMN "titikDakwahId" SET NOT NULL;
  END IF;
END $$;

DROP TABLE IF EXISTS "TitikSafari" CASCADE;
DROP TYPE IF EXISTS "JenisTitikSafari";

CREATE TABLE IF NOT EXISTS "TitikMukim" (
    "id" TEXT NOT NULL,
    "unitId" TEXT,
    "nama" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "provinsi" TEXT NOT NULL,
    "kabupaten" TEXT NOT NULL,
    "kecamatan" TEXT NOT NULL,
    "desa" TEXT NOT NULL,
    "dusun" TEXT,
    "picNama" TEXT,
    "picNoHp" TEXT,
    "kapasitas" INTEGER NOT NULL DEFAULT 4,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TitikMukim_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "TitikDakwah" (
    "id" TEXT NOT NULL,
    "unitId" TEXT,
    "nama" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "provinsi" TEXT NOT NULL,
    "kabupaten" TEXT NOT NULL,
    "kecamatan" TEXT NOT NULL,
    "desa" TEXT NOT NULL,
    "dusun" TEXT,
    "tipeDakwah" "TipeDakwah" NOT NULL DEFAULT 'MASJID',
    "picNama" TEXT,
    "picNoHp" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "titikMukimId" TEXT,

    CONSTRAINT "TitikDakwah_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Laporan5" (
    "id" TEXT NOT NULL,
    "unitId" TEXT,
    "nomor" INTEGER NOT NULL,
    "judul" TEXT NOT NULL,
    "isi" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "status" "StatusLaporan5" NOT NULL DEFAULT 'DRAFT',
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Laporan5_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "TitikMukim_unitId_idx" ON "TitikMukim"("unitId");
CREATE INDEX IF NOT EXISTS "TitikMukim_provinsi_kabupaten_idx" ON "TitikMukim"("provinsi", "kabupaten");
CREATE INDEX IF NOT EXISTS "TitikDakwah_unitId_idx" ON "TitikDakwah"("unitId");
CREATE INDEX IF NOT EXISTS "TitikDakwah_provinsi_kabupaten_idx" ON "TitikDakwah"("provinsi", "kabupaten");
CREATE INDEX IF NOT EXISTS "Laporan5_unitId_idx" ON "Laporan5"("unitId");
CREATE UNIQUE INDEX IF NOT EXISTS "Laporan5_unitId_nomor_key" ON "Laporan5"("unitId", "nomor");
CREATE INDEX IF NOT EXISTS "DelegasiSafari_titikMukimId_idx" ON "DelegasiSafari"("titikMukimId");
CREATE INDEX IF NOT EXISTS "DelegasiSafari_titikDakwahId_idx" ON "DelegasiSafari"("titikDakwahId");
CREATE UNIQUE INDEX IF NOT EXISTS "DelegasiSafari_titikMukimId_userId_key" ON "DelegasiSafari"("titikMukimId", "userId");
CREATE UNIQUE INDEX IF NOT EXISTS "DelegasiSafari_titikDakwahId_userId_key" ON "DelegasiSafari"("titikDakwahId", "userId");

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'TitikMukim_unitId_fkey') THEN
    ALTER TABLE "TitikMukim" ADD CONSTRAINT "TitikMukim_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'TitikDakwah_unitId_fkey') THEN
    ALTER TABLE "TitikDakwah" ADD CONSTRAINT "TitikDakwah_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'TitikDakwah_titikMukimId_fkey') THEN
    ALTER TABLE "TitikDakwah" ADD CONSTRAINT "TitikDakwah_titikMukimId_fkey" FOREIGN KEY ("titikMukimId") REFERENCES "TitikMukim"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'DelegasiSafari_titikMukimId_fkey') THEN
    ALTER TABLE "DelegasiSafari" ADD CONSTRAINT "DelegasiSafari_titikMukimId_fkey" FOREIGN KEY ("titikMukimId") REFERENCES "TitikMukim"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'DelegasiSafari_titikDakwahId_fkey') THEN
    ALTER TABLE "DelegasiSafari" ADD CONSTRAINT "DelegasiSafari_titikDakwahId_fkey" FOREIGN KEY ("titikDakwahId") REFERENCES "TitikDakwah"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Laporan5_unitId_fkey') THEN
    ALTER TABLE "Laporan5" ADD CONSTRAINT "Laporan5_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Laporan5_createdById_fkey') THEN
    ALTER TABLE "Laporan5" ADD CONSTRAINT "Laporan5_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
  END IF;
END $$;
