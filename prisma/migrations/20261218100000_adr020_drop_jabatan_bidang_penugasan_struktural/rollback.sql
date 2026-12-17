-- ROLLBACK ADR-020: buat ulang 3 tabel yang di-drop migrasi
-- 20261218100000_adr020_drop_jabatan_bidang_penugasan_struktural.
-- DDL di bawah mencerminkan struktur TEPAT di DB produksi sebelum migrasi
-- (dicek via information_schema + pg_constraint + pg_indexes).

CREATE TABLE "Bidang" (
    "id" TEXT NOT NULL,
    "namaBidang" TEXT NOT NULL,
    "kodeBidang" TEXT NOT NULL,
    "urutan" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Bidang_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Jabatan" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "bidangId" TEXT,
    "namaJabatan" TEXT NOT NULL,
    "urutanTampilan" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Jabatan_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "PenugasanStruktural" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "jabatanId" TEXT NOT NULL,
    "periodeId" TEXT NOT NULL,
    "tanggalMulai" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tanggalSelesai" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PenugasanStruktural_pkey" PRIMARY KEY ("id")
);

-- Foreign key
ALTER TABLE "Jabatan" ADD CONSTRAINT "Jabatan_unitId_fkey"
  FOREIGN KEY ("unitId") REFERENCES "UnitOrganisasi"(id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Jabatan" ADD CONSTRAINT "Jabatan_bidangId_fkey"
  FOREIGN KEY ("bidangId") REFERENCES "Bidang"(id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "PenugasanStruktural" ADD CONSTRAINT "PenugasanStruktural_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"(id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "PenugasanStruktural" ADD CONSTRAINT "PenugasanStruktural_jabatanId_fkey"
  FOREIGN KEY ("jabatanId") REFERENCES "Jabatan"(id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "PenugasanStruktural" ADD CONSTRAINT "PenugasanStruktural_periodeId_fkey"
  FOREIGN KEY ("periodeId") REFERENCES "PeriodeKhidmat"(id) ON DELETE CASCADE ON UPDATE CASCADE;

-- Unique + index
CREATE UNIQUE INDEX "Bidang_kodeBidang_key" ON "Bidang"("kodeBidang");
CREATE INDEX "Bidang_kodeBidang_idx" ON "Bidang"("kodeBidang");
CREATE INDEX "Jabatan_unitId_idx" ON "Jabatan"("unitId");
CREATE INDEX "Jabatan_bidangId_idx" ON "Jabatan"("bidangId");
CREATE UNIQUE INDEX "PenugasanStruktural_userId_jabatanId_periodeId_key"
  ON "PenugasanStruktural"("userId", "jabatanId", "periodeId");
CREATE INDEX "PenugasanStruktural_userId_idx" ON "PenugasanStruktural"("userId");
CREATE INDEX "PenugasanStruktural_jabatanId_idx" ON "PenugasanStruktural"("jabatanId");
CREATE INDEX "PenugasanStruktural_periodeId_idx" ON "PenugasanStruktural"("periodeId");
