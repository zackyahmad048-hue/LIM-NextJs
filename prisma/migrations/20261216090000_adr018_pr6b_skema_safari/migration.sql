-- CreateEnum
CREATE TYPE "JenisPondok" AS ENUM ('INDUK', 'UNIT');

-- AlterTable
ALTER TABLE "Basecamp" ADD COLUMN     "createdById" TEXT,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "panitiaSafariDaerahId" TEXT,
ADD COLUMN     "unitId" TEXT;

-- AlterTable
ALTER TABLE "DelegasiSafari" ADD COLUMN     "asalDaerah" TEXT,
ADD COLUMN     "createdById" TEXT,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "desa" TEXT,
ADD COLUMN     "dusun" TEXT,
ADD COLUMN     "himpunanPelajar" TEXT,
ADD COLUMN     "jenisPondok" "JenisPondok",
ADD COLUMN     "kabupatenKota" TEXT,
ADD COLUMN     "kamar" TEXT,
ADD COLUMN     "kecamatan" TEXT,
ADD COLUMN     "namaMediator" TEXT,
ADD COLUMN     "panitiaSafariDaerahId" TEXT,
ADD COLUMN     "rtRw" TEXT,
ADD COLUMN     "unitPondok" TEXT;

-- AlterTable
ALTER TABLE "JurnalHarianSafari" ADD COLUMN     "adaKendala" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "baktiSosialCatatan" TEXT,
ADD COLUMN     "baktiSosialDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "catatanUmum" TEXT,
ADD COLUMN     "createdById" TEXT,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "imamAshar" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "imamDzuhur" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "imamIsya" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "imamMaghrib" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "imamSubuh" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "imamTarawihDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "jumlahSantriTpq" INTEGER,
ADD COLUMN     "kegiatanPositifLain" TEXT,
ADD COLUMN     "kendalaCatatan" TEXT,
ADD COLUMN     "kuliahSubuhDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "kulsubCatatan" TEXT,
ADD COLUMN     "kulsubIsi" TEXT,
ADD COLUMN     "kulsubJumlahJamaah" INTEGER,
ADD COLUMN     "kultumCatatan" TEXT,
ADD COLUMN     "kultumDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "kultumIsi" TEXT,
ADD COLUMN     "kultumJumlahJamaah" INTEGER,
ADD COLUMN     "mengajarTpqDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "muasyarohCatatan" TEXT,
ADD COLUMN     "muasyarohDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "ngajiKupingDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "ngajiKupingMateri" TEXT,
ADD COLUMN     "pelajaranTpq" TEXT,
ADD COLUMN     "ziarahCatatan" TEXT,
ADD COLUMN     "ziarahMakamDilaksanakan" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "LaporanSafariI" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporan5" NOT NULL DEFAULT 'DRAFT',
    "jumlahDelegasiWajib" INTEGER NOT NULL DEFAULT 0,
    "jumlahDelegasiNonWajib" INTEGER NOT NULL DEFAULT 0,
    "jumlahDelegasiQodlo" INTEGER NOT NULL DEFAULT 0,
    "teknisPemberangkatan" TEXT,
    "lokasiSafariDakwah" TEXT,
    "titikDakwah" TEXT,
    "titikMukim" TEXT,
    "mckDanFasilitas" TEXT,
    "catatanPenerimaan" TEXT,
    "createdById" TEXT NOT NULL,
    "unitId" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariI_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanSafariII" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporan5" NOT NULL DEFAULT 'DRAFT',
    "cekKegiatanDelegasi" TEXT,
    "konsumsi" TEXT,
    "kondisiEkonomiMasyarakat" TEXT,
    "sikapPerhatianPcPwHimasal" TEXT,
    "cekDataDelegasiDanMediator" TEXT,
    "sowanTokohMasyarakat" TEXT,
    "catatanPenerimaan" TEXT,
    "createdById" TEXT NOT NULL,
    "unitId" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariII_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanSafariIII" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporan5" NOT NULL DEFAULT 'DRAFT',
    "tingkatKeagamaanMasyarakat" TEXT,
    "teknisPemantauanPcPwBsr" TEXT,
    "partisipasiMasyarakat" TEXT,
    "perkembanganKegiatanDelegasi" TEXT,
    "muasyarahDanAnjangsana" TEXT,
    "catatanPenerimaan" TEXT,
    "createdById" TEXT NOT NULL,
    "unitId" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariIII_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanSafariIV" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporan5" NOT NULL DEFAULT 'DRAFT',
    "laporanHasilSidak" TEXT,
    "tanggapanMasyarakat" TEXT,
    "tingkatDayaSerapMateri" TEXT,
    "perkembanganProgramPanitia" TEXT,
    "perkembanganMuasyarah" TEXT,
    "catatanPenerimaan" TEXT,
    "createdById" TEXT NOT NULL,
    "unitId" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariIV_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanSafariV" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporan5" NOT NULL DEFAULT 'DRAFT',
    "teknisPenutupanDanPemulangan" TEXT,
    "validasiDataDelegasi" TEXT,
    "masukanDariMasyarakat" TEXT,
    "tindakLanjut" TEXT,
    "catatanPenerimaan" TEXT,
    "createdById" TEXT NOT NULL,
    "unitId" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariV_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserPanitia" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserPanitia_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LaporanSafariI_panitiaSafariDaerahId_idx" ON "LaporanSafariI"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "LaporanSafariI_createdById_idx" ON "LaporanSafariI"("createdById");

-- CreateIndex
CREATE INDEX "LaporanSafariI_unitId_idx" ON "LaporanSafariI"("unitId");

-- CreateIndex
CREATE INDEX "LaporanSafariI_deletedAt_createdAt_idx" ON "LaporanSafariI"("deletedAt", "createdAt");

-- CreateIndex
CREATE INDEX "LaporanSafariI_updatedAt_idx" ON "LaporanSafariI"("updatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariI_panitiaSafariDaerahId_periode_key" ON "LaporanSafariI"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE INDEX "LaporanSafariII_panitiaSafariDaerahId_idx" ON "LaporanSafariII"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "LaporanSafariII_createdById_idx" ON "LaporanSafariII"("createdById");

-- CreateIndex
CREATE INDEX "LaporanSafariII_unitId_idx" ON "LaporanSafariII"("unitId");

-- CreateIndex
CREATE INDEX "LaporanSafariII_deletedAt_createdAt_idx" ON "LaporanSafariII"("deletedAt", "createdAt");

-- CreateIndex
CREATE INDEX "LaporanSafariII_updatedAt_idx" ON "LaporanSafariII"("updatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariII_panitiaSafariDaerahId_periode_key" ON "LaporanSafariII"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE INDEX "LaporanSafariIII_panitiaSafariDaerahId_idx" ON "LaporanSafariIII"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "LaporanSafariIII_createdById_idx" ON "LaporanSafariIII"("createdById");

-- CreateIndex
CREATE INDEX "LaporanSafariIII_unitId_idx" ON "LaporanSafariIII"("unitId");

-- CreateIndex
CREATE INDEX "LaporanSafariIII_deletedAt_createdAt_idx" ON "LaporanSafariIII"("deletedAt", "createdAt");

-- CreateIndex
CREATE INDEX "LaporanSafariIII_updatedAt_idx" ON "LaporanSafariIII"("updatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariIII_panitiaSafariDaerahId_periode_key" ON "LaporanSafariIII"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE INDEX "LaporanSafariIV_panitiaSafariDaerahId_idx" ON "LaporanSafariIV"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "LaporanSafariIV_createdById_idx" ON "LaporanSafariIV"("createdById");

-- CreateIndex
CREATE INDEX "LaporanSafariIV_unitId_idx" ON "LaporanSafariIV"("unitId");

-- CreateIndex
CREATE INDEX "LaporanSafariIV_deletedAt_createdAt_idx" ON "LaporanSafariIV"("deletedAt", "createdAt");

-- CreateIndex
CREATE INDEX "LaporanSafariIV_updatedAt_idx" ON "LaporanSafariIV"("updatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariIV_panitiaSafariDaerahId_periode_key" ON "LaporanSafariIV"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE INDEX "LaporanSafariV_panitiaSafariDaerahId_idx" ON "LaporanSafariV"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "LaporanSafariV_createdById_idx" ON "LaporanSafariV"("createdById");

-- CreateIndex
CREATE INDEX "LaporanSafariV_unitId_idx" ON "LaporanSafariV"("unitId");

-- CreateIndex
CREATE INDEX "LaporanSafariV_deletedAt_createdAt_idx" ON "LaporanSafariV"("deletedAt", "createdAt");

-- CreateIndex
CREATE INDEX "LaporanSafariV_updatedAt_idx" ON "LaporanSafariV"("updatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariV_panitiaSafariDaerahId_periode_key" ON "LaporanSafariV"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE UNIQUE INDEX "UserPanitia_userId_key" ON "UserPanitia"("userId");

-- CreateIndex
CREATE INDEX "UserPanitia_panitiaSafariDaerahId_idx" ON "UserPanitia"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "Basecamp_panitiaSafariDaerahId_idx" ON "Basecamp"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "Basecamp_unitId_idx" ON "Basecamp"("unitId");

-- CreateIndex
CREATE INDEX "Basecamp_deletedAt_idx" ON "Basecamp"("deletedAt");

-- CreateIndex
CREATE INDEX "DelegasiSafari_panitiaSafariDaerahId_idx" ON "DelegasiSafari"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "DelegasiSafari_deletedAt_idx" ON "DelegasiSafari"("deletedAt");

-- CreateIndex
CREATE INDEX "JurnalHarianSafari_deletedAt_idx" ON "JurnalHarianSafari"("deletedAt");

-- AddForeignKey
ALTER TABLE "DelegasiSafari" ADD CONSTRAINT "DelegasiSafari_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DelegasiSafari" ADD CONSTRAINT "DelegasiSafari_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JurnalHarianSafari" ADD CONSTRAINT "JurnalHarianSafari_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariI" ADD CONSTRAINT "LaporanSafariI_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariI" ADD CONSTRAINT "LaporanSafariI_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariI" ADD CONSTRAINT "LaporanSafariI_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariII" ADD CONSTRAINT "LaporanSafariII_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariII" ADD CONSTRAINT "LaporanSafariII_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariII" ADD CONSTRAINT "LaporanSafariII_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariIII" ADD CONSTRAINT "LaporanSafariIII_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariIII" ADD CONSTRAINT "LaporanSafariIII_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariIII" ADD CONSTRAINT "LaporanSafariIII_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariIV" ADD CONSTRAINT "LaporanSafariIV_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariIV" ADD CONSTRAINT "LaporanSafariIV_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariIV" ADD CONSTRAINT "LaporanSafariIV_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariV" ADD CONSTRAINT "LaporanSafariV_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariV" ADD CONSTRAINT "LaporanSafariV_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariV" ADD CONSTRAINT "LaporanSafariV_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Basecamp" ADD CONSTRAINT "Basecamp_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Basecamp" ADD CONSTRAINT "Basecamp_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Basecamp" ADD CONSTRAINT "Basecamp_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserPanitia" ADD CONSTRAINT "UserPanitia_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserPanitia" ADD CONSTRAINT "UserPanitia_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- ADR-019 PR-6b: RLS LaporanSafariI..V + UserPanitia.
-- Memakai fungsi PR-4 (panitia_is_manager/panitia_can_read/panitia_can_write,
-- sumber unit aktor OrganizationalAccount). Rollback: DROP POLICY *_tenant_* di
-- bawah + DROP FUNCTION bila belum dipakai migrasi lain (jangan drop fungsi PR-4).

ALTER TABLE "LaporanSafariI" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariI" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariII" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariII" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariIII" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariIII" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariIV" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariIV" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariV" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariV" FORCE ROW LEVEL SECURITY;
ALTER TABLE "UserPanitia" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "UserPanitia" FORCE ROW LEVEL SECURITY;

-- Laporan I
CREATE POLICY "LaporanSafariI_tenant_select" ON "LaporanSafariI" FOR SELECT USING (public.panitia_is_manager() OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariI_tenant_insert" ON "LaporanSafariI" FOR INSERT WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariI_tenant_update" ON "LaporanSafariI" FOR UPDATE USING (public.panitia_is_manager() OR public.panitia_can_write("unitId")) WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariI_tenant_delete" ON "LaporanSafariI" FOR DELETE USING (public.panitia_is_manager());

-- Laporan II
CREATE POLICY "LaporanSafariII_tenant_select" ON "LaporanSafariII" FOR SELECT USING (public.panitia_is_manager() OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariII_tenant_insert" ON "LaporanSafariII" FOR INSERT WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariII_tenant_update" ON "LaporanSafariII" FOR UPDATE USING (public.panitia_is_manager() OR public.panitia_can_write("unitId")) WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariII_tenant_delete" ON "LaporanSafariII" FOR DELETE USING (public.panitia_is_manager());

-- Laporan III
CREATE POLICY "LaporanSafariIII_tenant_select" ON "LaporanSafariIII" FOR SELECT USING (public.panitia_is_manager() OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariIII_tenant_insert" ON "LaporanSafariIII" FOR INSERT WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariIII_tenant_update" ON "LaporanSafariIII" FOR UPDATE USING (public.panitia_is_manager() OR public.panitia_can_write("unitId")) WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariIII_tenant_delete" ON "LaporanSafariIII" FOR DELETE USING (public.panitia_is_manager());

-- Laporan IV
CREATE POLICY "LaporanSafariIV_tenant_select" ON "LaporanSafariIV" FOR SELECT USING (public.panitia_is_manager() OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariIV_tenant_insert" ON "LaporanSafariIV" FOR INSERT WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariIV_tenant_update" ON "LaporanSafariIV" FOR UPDATE USING (public.panitia_is_manager() OR public.panitia_can_write("unitId")) WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariIV_tenant_delete" ON "LaporanSafariIV" FOR DELETE USING (public.panitia_is_manager());

-- Laporan V
CREATE POLICY "LaporanSafariV_tenant_select" ON "LaporanSafariV" FOR SELECT USING (public.panitia_is_manager() OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariV_tenant_insert" ON "LaporanSafariV" FOR INSERT WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariV_tenant_update" ON "LaporanSafariV" FOR UPDATE USING (public.panitia_is_manager() OR public.panitia_can_write("unitId")) WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));
CREATE POLICY "LaporanSafariV_tenant_delete" ON "LaporanSafariV" FOR DELETE USING (public.panitia_is_manager());

-- UserPanitia: tulis hanya pengelola; baca pengelola atau pemilik tautan.
CREATE POLICY "UserPanitia_tenant_select" ON "UserPanitia" FOR SELECT USING (public.panitia_is_manager() OR "userId" = current_setting('app.user_id', true));
CREATE POLICY "UserPanitia_tenant_insert" ON "UserPanitia" FOR INSERT WITH CHECK (public.panitia_is_manager());
CREATE POLICY "UserPanitia_tenant_update" ON "UserPanitia" FOR UPDATE USING (public.panitia_is_manager()) WITH CHECK (public.panitia_is_manager());
CREATE POLICY "UserPanitia_tenant_delete" ON "UserPanitia" FOR DELETE USING (public.panitia_is_manager());
