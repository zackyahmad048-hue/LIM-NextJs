-- ADR-015: field production (createdById/unitId/deletedAt) untuk Laporan II–V,
-- menyamakan dengan LaporanSafariI. Aditif; createdById di-backfill sebelum NOT NULL.

ALTER TABLE "LaporanSafariII" ADD COLUMN IF NOT EXISTS "createdById" TEXT;
ALTER TABLE "LaporanSafariII" ADD COLUMN IF NOT EXISTS "unitId" TEXT;
ALTER TABLE "LaporanSafariII" ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP(3);
UPDATE "LaporanSafariII" SET "createdById" = '' WHERE "createdById" IS NULL;
ALTER TABLE "LaporanSafariII" ALTER COLUMN "createdById" SET NOT NULL;
CREATE INDEX IF NOT EXISTS "LaporanSafariII_panitiaSafariDaerahId_idx" ON "LaporanSafariII"("panitiaSafariDaerahId");
CREATE INDEX IF NOT EXISTS "LaporanSafariII_createdById_idx" ON "LaporanSafariII"("createdById");
CREATE INDEX IF NOT EXISTS "LaporanSafariII_unitId_idx" ON "LaporanSafariII"("unitId");
CREATE INDEX IF NOT EXISTS "LaporanSafariII_deletedAt_createdAt_idx" ON "LaporanSafariII"("deletedAt", "createdAt");

ALTER TABLE "LaporanSafariIII" ADD COLUMN IF NOT EXISTS "createdById" TEXT;
ALTER TABLE "LaporanSafariIII" ADD COLUMN IF NOT EXISTS "unitId" TEXT;
ALTER TABLE "LaporanSafariIII" ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP(3);
UPDATE "LaporanSafariIII" SET "createdById" = '' WHERE "createdById" IS NULL;
ALTER TABLE "LaporanSafariIII" ALTER COLUMN "createdById" SET NOT NULL;
CREATE INDEX IF NOT EXISTS "LaporanSafariIII_createdById_idx" ON "LaporanSafariIII"("createdById");
CREATE INDEX IF NOT EXISTS "LaporanSafariIII_unitId_idx" ON "LaporanSafariIII"("unitId");
CREATE INDEX IF NOT EXISTS "LaporanSafariIII_deletedAt_createdAt_idx" ON "LaporanSafariIII"("deletedAt", "createdAt");

ALTER TABLE "LaporanSafariIV" ADD COLUMN IF NOT EXISTS "createdById" TEXT;
ALTER TABLE "LaporanSafariIV" ADD COLUMN IF NOT EXISTS "unitId" TEXT;
ALTER TABLE "LaporanSafariIV" ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP(3);
UPDATE "LaporanSafariIV" SET "createdById" = '' WHERE "createdById" IS NULL;
ALTER TABLE "LaporanSafariIV" ALTER COLUMN "createdById" SET NOT NULL;
CREATE INDEX IF NOT EXISTS "LaporanSafariIV_createdById_idx" ON "LaporanSafariIV"("createdById");
CREATE INDEX IF NOT EXISTS "LaporanSafariIV_unitId_idx" ON "LaporanSafariIV"("unitId");
CREATE INDEX IF NOT EXISTS "LaporanSafariIV_deletedAt_createdAt_idx" ON "LaporanSafariIV"("deletedAt", "createdAt");

ALTER TABLE "LaporanSafariV" ADD COLUMN IF NOT EXISTS "createdById" TEXT;
ALTER TABLE "LaporanSafariV" ADD COLUMN IF NOT EXISTS "unitId" TEXT;
ALTER TABLE "LaporanSafariV" ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP(3);
UPDATE "LaporanSafariV" SET "createdById" = '' WHERE "createdById" IS NULL;
ALTER TABLE "LaporanSafariV" ALTER COLUMN "createdById" SET NOT NULL;
CREATE INDEX IF NOT EXISTS "LaporanSafariV_createdById_idx" ON "LaporanSafariV"("createdById");
CREATE INDEX IF NOT EXISTS "LaporanSafariV_unitId_idx" ON "LaporanSafariV"("unitId");
CREATE INDEX IF NOT EXISTS "LaporanSafariV_deletedAt_createdAt_idx" ON "LaporanSafariV"("deletedAt", "createdAt");
