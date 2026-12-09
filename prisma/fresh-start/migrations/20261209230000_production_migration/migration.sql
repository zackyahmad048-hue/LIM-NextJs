-- CreateEnum
CREATE TYPE "TingkatKepengurusan" AS ENUM ('PP', 'BIDANG_PP', 'PW', 'PC');

-- CreateEnum
CREATE TYPE "JenisAkun" AS ENUM ('OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_SAFARI_RAMADAN', 'PANITIA_SAFARI_DAERAH');

-- CreateEnum
CREATE TYPE "StatusLaporanSafari" AS ENUM ('DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK');

-- AlterTable
ALTER TABLE "DelegasiSafariRamadan" DROP COLUMN "kepanitiaanSafariDaerah",
ADD COLUMN     "panitiaSafariDaerahId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "PanitiaSafariDaerah" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "kodeIndeks" TEXT NOT NULL,
    "tingkat" "TingkatKepengurusan" NOT NULL,
    "parentId" TEXT,
    "akunId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PanitiaSafariDaerah_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Akun" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "jenisAkun" "JenisAkun" NOT NULL,
    "panitiaSafariDaerahId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Akun_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "actorEmail" TEXT NOT NULL,
    "entity" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanSafariI" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporanSafari" NOT NULL DEFAULT 'DRAFT',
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
    "status" "StatusLaporanSafari" NOT NULL DEFAULT 'DRAFT',
    "cekKegiatanDelegasi" TEXT,
    "konsumsi" TEXT,
    "kondisiEkonomiMasyarakat" TEXT,
    "sikapPerhatianPcPwHimasal" TEXT,
    "cekDataDelegasiDanMediator" TEXT,
    "sowanTokohMasyarakat" TEXT,
    "catatanPenerimaan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariII_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanSafariIII" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporanSafari" NOT NULL DEFAULT 'DRAFT',
    "tingkatKeagamaanMasyarakat" TEXT,
    "teknisPemantauanPcPwBsr" TEXT,
    "partisipasiMasyarakat" TEXT,
    "perkembanganKegiatanDelegasi" TEXT,
    "muasyarahDanAnjangsana" TEXT,
    "catatanPenerimaan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariIII_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanSafariIV" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporanSafari" NOT NULL DEFAULT 'DRAFT',
    "laporanHasilSidak" TEXT,
    "tanggapanMasyarakat" TEXT,
    "tingkatDayaSerapMateri" TEXT,
    "perkembanganProgramPanitia" TEXT,
    "perkembanganMuasyarah" TEXT,
    "catatanPenerimaan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariIV_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanSafariV" (
    "id" TEXT NOT NULL,
    "panitiaSafariDaerahId" TEXT NOT NULL,
    "periode" TEXT NOT NULL,
    "status" "StatusLaporanSafari" NOT NULL DEFAULT 'DRAFT',
    "teknisPenutupanDanPemulangan" TEXT,
    "validasiDataDelegasi" TEXT,
    "masukanDariMasyarakat" TEXT,
    "tindakLanjut" TEXT,
    "catatanPenerimaan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariV_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PanitiaSafariDaerah_kodeIndeks_key" ON "PanitiaSafariDaerah"("kodeIndeks");

-- CreateIndex
CREATE INDEX "PanitiaSafariDaerah_parentId_idx" ON "PanitiaSafariDaerah"("parentId");

-- CreateIndex
CREATE INDEX "PanitiaSafariDaerah_akunId_idx" ON "PanitiaSafariDaerah"("akunId");

-- CreateIndex
CREATE UNIQUE INDEX "Akun_email_key" ON "Akun"("email");

-- CreateIndex
CREATE INDEX "Akun_panitiaSafariDaerahId_idx" ON "Akun"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "AuditLog_action_idx" ON "AuditLog"("action");

-- CreateIndex
CREATE INDEX "AuditLog_actorEmail_idx" ON "AuditLog"("actorEmail");

-- CreateIndex
CREATE INDEX "AuditLog_createdAt_idx" ON "AuditLog"("createdAt");

-- CreateIndex
CREATE INDEX "LaporanSafariI_panitiaSafariDaerahId_idx" ON "LaporanSafariI"("panitiaSafariDaerahId");

-- CreateIndex
CREATE INDEX "LaporanSafariI_createdById_idx" ON "LaporanSafariI"("createdById");

-- CreateIndex
CREATE INDEX "LaporanSafariI_unitId_idx" ON "LaporanSafariI"("unitId");

-- CreateIndex
CREATE INDEX "LaporanSafariI_deletedAt_createdAt_idx" ON "LaporanSafariI"("deletedAt", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariI_panitiaSafariDaerahId_periode_key" ON "LaporanSafariI"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariII_panitiaSafariDaerahId_periode_key" ON "LaporanSafariII"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE INDEX "LaporanSafariIII_panitiaSafariDaerahId_idx" ON "LaporanSafariIII"("panitiaSafariDaerahId");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariIII_panitiaSafariDaerahId_periode_key" ON "LaporanSafariIII"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE INDEX "LaporanSafariIV_panitiaSafariDaerahId_idx" ON "LaporanSafariIV"("panitiaSafariDaerahId");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariIV_panitiaSafariDaerahId_periode_key" ON "LaporanSafariIV"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE INDEX "LaporanSafariV_panitiaSafariDaerahId_idx" ON "LaporanSafariV"("panitiaSafariDaerahId");

-- CreateIndex
CREATE UNIQUE INDEX "LaporanSafariV_panitiaSafariDaerahId_periode_key" ON "LaporanSafariV"("panitiaSafariDaerahId", "periode");

-- CreateIndex
CREATE INDEX "DelegasiSafariRamadan_panitiaSafariDaerahId_idx" ON "DelegasiSafariRamadan"("panitiaSafariDaerahId");

-- AddForeignKey
ALTER TABLE "PanitiaSafariDaerah" ADD CONSTRAINT "PanitiaSafariDaerah_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DelegasiSafariRamadan" ADD CONSTRAINT "DelegasiSafariRamadan_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Akun" ADD CONSTRAINT "Akun_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariI" ADD CONSTRAINT "LaporanSafariI_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariII" ADD CONSTRAINT "LaporanSafariII_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariIII" ADD CONSTRAINT "LaporanSafariIII_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariIV" ADD CONSTRAINT "LaporanSafariIV_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanSafariV" ADD CONSTRAINT "LaporanSafariV_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

