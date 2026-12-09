/*
  Warnings:

  - Added the required column `jenisKegiatan` to the `JurnalHarianSafari` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lokasi` to the `JurnalHarianSafari` table without a default value. This is not possible if the table is not empty.
  - Added the required column `jenisTitik` to the `TitikSafari` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "StatusAbsensi" AS ENUM ('HADIR', 'IZIN', 'SICK', 'ALFA', 'REMUKAN');

-- CreateEnum
CREATE TYPE "JenisTitikSafari" AS ENUM ('MUKIM', 'DAKWAH');

-- CreateEnum
CREATE TYPE "JenisKegiatan" AS ENUM ('KULTUM', 'MUASAROH', 'IMAM_TARAWIH', 'TPQ_MADIN', 'NGAJI_KUPING', 'KUPPUR_HAI', 'ZIARAH', 'BAKTIF_SOSIAL', 'KEGIATAN_LAINNYA');

-- CreateEnum
CREATE TYPE "JenisMediator" AS ENUM ('PENGHUBUNG', 'PENGANTAR', 'PENGELOL');

-- CreateEnum
CREATE TYPE "StatusMediator" AS ENUM ('AKTIF', 'TIDAK_AKTIF');

-- CreateEnum
CREATE TYPE "StatusBasecamp" AS ENUM ('AKTIF', 'TIDAK_AKTIF', 'DISELESAI');

-- CreateEnum
CREATE TYPE "KategoriDelegasi" AS ENUM ('WAJIB', 'NORMAL', 'QODLO');

-- CreateEnum
CREATE TYPE "LokasiKegiatan" AS ENUM ('TITIK_MUKIM', 'TITIK_DAKWAH');

-- AlterTable
ALTER TABLE "DelegasiSafari" ADD COLUMN     "kategoriDelegasi" "KategoriDelegasi" NOT NULL DEFAULT 'NORMAL',
ADD COLUMN     "sertifikasiAlQuran" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "JurnalHarianSafari" ADD COLUMN     "dikirimKePusat" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "dikirimOlehId" TEXT,
ADD COLUMN     "jenisKegiatan" "JenisKegiatan" NOT NULL,
ADD COLUMN     "lokasi" "LokasiKegiatan" NOT NULL,
ADD COLUMN     "tanggalDikirim" TIMESTAMP(3),
ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "TitikSafari" ADD COLUMN     "dusun" TEXT,
ADD COLUMN     "jenisTitik" "JenisTitikSafari" NOT NULL,
ADD COLUMN     "titikMukimId" TEXT;

-- CreateTable
CREATE TABLE "AbsensiHarian" (
    "id" TEXT NOT NULL,
    "penugasanId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "status" "StatusAbsensi" NOT NULL DEFAULT 'HADIR',
    "jumlahJamaah" INTEGER,
    "keterangan" TEXT,

    CONSTRAINT "AbsensiHarian_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mediator" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "noHp" TEXT NOT NULL,
    "email" TEXT,
    "alamat" TEXT,
    "kecamatan" TEXT NOT NULL,
    "kabupaten" TEXT NOT NULL,
    "provinsi" TEXT NOT NULL,
    "peran" "JenisMediator" NOT NULL DEFAULT 'PENGHUBUNG',
    "status" "StatusMediator" NOT NULL DEFAULT 'AKTIF',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Mediator_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DelegasiMediator" (
    "id" TEXT NOT NULL,
    "delegasiId" TEXT NOT NULL,
    "mediatorId" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "aktivitas" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DelegasiMediator_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Basecamp" (
    "id" TEXT NOT NULL,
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

-- CreateTable
CREATE TABLE "DelegasiBasecamp" (
    "id" TEXT NOT NULL,
    "delegasiId" TEXT NOT NULL,
    "basecampId" TEXT NOT NULL,
    "tanggalMasuk" TIMESTAMP(3) NOT NULL,
    "tanggalKeluar" TIMESTAMP(3),
    "keterangan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DelegasiBasecamp_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AbsensiHarian_tanggal_idx" ON "AbsensiHarian"("tanggal");

-- CreateIndex
CREATE UNIQUE INDEX "AbsensiHarian_penugasanId_userId_tanggal_key" ON "AbsensiHarian"("penugasanId", "userId", "tanggal");

-- CreateIndex
CREATE INDEX "Mediator_provinsi_kabupaten_idx" ON "Mediator"("provinsi", "kabupaten");

-- CreateIndex
CREATE UNIQUE INDEX "DelegasiMediator_delegasiId_mediatorId_tanggal_key" ON "DelegasiMediator"("delegasiId", "mediatorId", "tanggal");

-- CreateIndex
CREATE INDEX "Basecamp_provinsi_kabupaten_idx" ON "Basecamp"("provinsi", "kabupaten");

-- CreateIndex
CREATE UNIQUE INDEX "DelegasiBasecamp_delegasiId_basecampId_tanggalMasuk_key" ON "DelegasiBasecamp"("delegasiId", "basecampId", "tanggalMasuk");

-- AddForeignKey
ALTER TABLE "AbsensiHarian" ADD CONSTRAINT "AbsensiHarian_penugasanId_fkey" FOREIGN KEY ("penugasanId") REFERENCES "Penugasan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AbsensiHarian" ADD CONSTRAINT "AbsensiHarian_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TitikSafari" ADD CONSTRAINT "TitikSafari_titikMukimId_fkey" FOREIGN KEY ("titikMukimId") REFERENCES "TitikSafari"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JurnalHarianSafari" ADD CONSTRAINT "JurnalHarianSafari_dikirimOlehId_fkey" FOREIGN KEY ("dikirimOlehId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DelegasiMediator" ADD CONSTRAINT "DelegasiMediator_delegasiId_fkey" FOREIGN KEY ("delegasiId") REFERENCES "DelegasiSafari"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DelegasiMediator" ADD CONSTRAINT "DelegasiMediator_mediatorId_fkey" FOREIGN KEY ("mediatorId") REFERENCES "Mediator"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DelegasiBasecamp" ADD CONSTRAINT "DelegasiBasecamp_delegasiId_fkey" FOREIGN KEY ("delegasiId") REFERENCES "DelegasiSafari"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DelegasiBasecamp" ADD CONSTRAINT "DelegasiBasecamp_basecampId_fkey" FOREIGN KEY ("basecampId") REFERENCES "Basecamp"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
