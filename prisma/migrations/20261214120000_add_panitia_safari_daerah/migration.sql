-- CreateEnum
CREATE TYPE "TingkatKepengurusan" AS ENUM ('PP', 'BIDANG_PP', 'PW', 'PC');

-- CreateTable
CREATE TABLE "PanitiaSafariDaerah" (
    "id" TEXT NOT NULL,
    "kodeIndeks" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "tingkat" "TingkatKepengurusan" NOT NULL,
    "parentId" TEXT,
    "unitId" TEXT,
    "createdById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "PanitiaSafariDaerah_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PanitiaSafariDaerah_kodeIndeks_key" ON "PanitiaSafariDaerah"("kodeIndeks");

-- CreateIndex
CREATE INDEX "PanitiaSafariDaerah_parentId_idx" ON "PanitiaSafariDaerah"("parentId");

-- CreateIndex
CREATE INDEX "PanitiaSafariDaerah_unitId_idx" ON "PanitiaSafariDaerah"("unitId");

-- CreateIndex
CREATE INDEX "PanitiaSafariDaerah_createdById_idx" ON "PanitiaSafariDaerah"("createdById");

-- CreateIndex
CREATE INDEX "PanitiaSafariDaerah_tingkat_idx" ON "PanitiaSafariDaerah"("tingkat");

-- CreateIndex
CREATE INDEX "PanitiaSafariDaerah_updatedAt_idx" ON "PanitiaSafariDaerah"("updatedAt");

-- CreateIndex
CREATE INDEX "PanitiaSafariDaerah_deletedAt_idx" ON "PanitiaSafariDaerah"("deletedAt");

-- AddForeignKey
ALTER TABLE "PanitiaSafariDaerah" ADD CONSTRAINT "PanitiaSafariDaerah_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- (no FK to UnitOrganisasi: ADR-018 koreksi — relasi ke StrukturOrganisasi/Bidang menyusul)

-- AddForeignKey
ALTER TABLE "PanitiaSafariDaerah" ADD CONSTRAINT "PanitiaSafariDaerah_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- RLS: PanitiaSafariDaerah is a tenant-scoped reference (unitId-keyed), same pattern as TitikMukim/TitikDakwah/Laporan5.
ALTER TABLE "PanitiaSafariDaerah" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PanitiaSafariDaerah" FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "PanitiaSafariDaerah_tenant_select" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "PanitiaSafariDaerah_tenant_insert" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "PanitiaSafariDaerah_tenant_update" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "PanitiaSafariDaerah_tenant_delete" ON "PanitiaSafariDaerah";
CREATE POLICY "PanitiaSafariDaerah_tenant_select" ON "PanitiaSafariDaerah" FOR SELECT USING (
  current_setting('app.scope', true) = 'PUSAT'
  OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
);
CREATE POLICY "PanitiaSafariDaerah_tenant_insert" ON "PanitiaSafariDaerah" FOR INSERT WITH CHECK (
  current_setting('app.scope', true) = 'PUSAT'
  OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
);
CREATE POLICY "PanitiaSafariDaerah_tenant_update" ON "PanitiaSafariDaerah" FOR UPDATE USING (
  current_setting('app.scope', true) = 'PUSAT'
  OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
) WITH CHECK (
  current_setting('app.scope', true) = 'PUSAT'
  OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
);
CREATE POLICY "PanitiaSafariDaerah_tenant_delete" ON "PanitiaSafariDaerah" FOR DELETE USING (
  current_setting('app.scope', true) = 'PUSAT'
  OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
);
