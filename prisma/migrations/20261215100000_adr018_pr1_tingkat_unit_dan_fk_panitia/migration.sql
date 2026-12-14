-- ADR-018 PR-1: kolom tingkat UnitOrganisasi (nullable sementara) + FK PanitiaSafariDaerah.unitId -> UnitOrganisasi (Restrict).
-- PR-2: backfill tingkat/unitId, lalu kunci NOT NULL dan hapus kolom tingkat/parentId interim pada panitia.
-- CreateEnum
CREATE TYPE "TingkatUnitOrganisasi" AS ENUM ('PP', 'PW', 'PC');

-- AlterTable
ALTER TABLE "UnitOrganisasi" ADD COLUMN     "tingkat" "TingkatUnitOrganisasi";

-- CreateIndex
CREATE INDEX "UnitOrganisasi_tingkat_idx" ON "UnitOrganisasi"("tingkat");

-- AddForeignKey
ALTER TABLE "PanitiaSafariDaerah" ADD CONSTRAINT "PanitiaSafariDaerah_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

