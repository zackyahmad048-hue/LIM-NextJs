-- CreateEnum
CREATE TYPE "TingkatKepengurusan" AS ENUM ('PP', 'BIDANG_PP', 'PW', 'PC');

-- CreateEnum
CREATE TYPE "JenisAkun" AS ENUM ('OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_SAFARI_RAMADAN', 'PANITIA_SAFARI_DAERAH');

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
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PanitiaSafariDaerah_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Akun" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "jenisAkun" "JenisAkun" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Akun_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PanitiaSafariDaerah_kodeIndeks_key" ON "PanitiaSafariDaerah"("kodeIndeks");

-- CreateIndex
CREATE INDEX "DelegasiSafariRamadan_panitiaSafariDaerahId_idx" ON "DelegasiSafariRamadan"("panitiaSafariDaerahId");

-- AddForeignKey
ALTER TABLE "PanitiaSafariDaerah" ADD CONSTRAINT "PanitiaSafariDaerah_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DelegasiSafariRamadan" ADD CONSTRAINT "DelegasiSafariRamadan_panitiaSafariDaerahId_fkey" FOREIGN KEY ("panitiaSafariDaerahId") REFERENCES "PanitiaSafariDaerah"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
