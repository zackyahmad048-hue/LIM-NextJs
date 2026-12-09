-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "ModulSistem" (
    "id" TEXT NOT NULL,
    "kode" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "parentId" TEXT,
    "urutan" INTEGER NOT NULL,
    "route" TEXT,
    "iconKey" TEXT,
    "deskripsi" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ModulSistem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DelegasiSafariRamadan" (
    "id" TEXT NOT NULL,
    "namaDelegasi" TEXT NOT NULL,
    "kepanitiaanSafariDaerah" TEXT NOT NULL,
    "titikDakwah" TEXT NOT NULL,
    "titikMukim" TEXT NOT NULL,
    "namaMediator" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DelegasiSafariRamadan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JurnalHarianSafariRamadan" (
    "id" TEXT NOT NULL,
    "delegasiId" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "kultumDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
    "kultumIsi" TEXT,
    "kultumJumlahJamaah" INTEGER,
    "kultumCatatan" TEXT,
    "muasyarohDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
    "muasyarohCatatan" TEXT,
    "imamSubuh" BOOLEAN NOT NULL DEFAULT false,
    "imamDzuhur" BOOLEAN NOT NULL DEFAULT false,
    "imamAshar" BOOLEAN NOT NULL DEFAULT false,
    "imamMaghrib" BOOLEAN NOT NULL DEFAULT false,
    "imamIsya" BOOLEAN NOT NULL DEFAULT false,
    "imamTarawihDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
    "mengajarTpqDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
    "jumlahSantriTpq" INTEGER,
    "pelajaranTpq" TEXT,
    "kuliahSubuhDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
    "kulsubIsi" TEXT,
    "kulsubJumlahJamaah" INTEGER,
    "kulsubCatatan" TEXT,
    "ziarahMakamDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
    "ziarahCatatan" TEXT,
    "baktiSosialDilaksanakan" BOOLEAN NOT NULL DEFAULT false,
    "baktiSosialCatatan" TEXT,
    "adaKendala" BOOLEAN NOT NULL DEFAULT false,
    "kendalaCatatan" TEXT,

    CONSTRAINT "JurnalHarianSafariRamadan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ModulSistem_kode_key" ON "ModulSistem"("kode");

-- CreateIndex
CREATE INDEX "ModulSistem_parentId_idx" ON "ModulSistem"("parentId");

-- CreateIndex
CREATE INDEX "JurnalHarianSafariRamadan_tanggal_idx" ON "JurnalHarianSafariRamadan"("tanggal");

-- CreateIndex
CREATE UNIQUE INDEX "JurnalHarianSafariRamadan_delegasiId_tanggal_key" ON "JurnalHarianSafariRamadan"("delegasiId", "tanggal");

-- AddForeignKey
ALTER TABLE "ModulSistem" ADD CONSTRAINT "ModulSistem_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "ModulSistem"("id") ON DELETE SET NULL ON UPDATE CASCADE;
