-- CreateEnum
CREATE TYPE "StatusLaporanSafari" AS ENUM ('DRAFT', 'DIKIRIM');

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
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanSafariV_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LaporanSafariI_panitiaSafariDaerahId_idx" ON "LaporanSafariI"("panitiaSafariDaerahId");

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
