-- Setelan Matrix & Flow yang dikelola Owner dari halaman Matrix.
-- Baris yang tidak ada berarti mengikuti matrix.ts di kode (fallback),
-- sehingga migrasi ini aman diterapkan sebelum/sesudah deploy kode.
-- Kolom role/modul sebagai teks tervalidasi schema domain (zod) agar
-- penambahan role/modul di kode tidak memerlukan migrasi enum baru.

-- CreateTable
CREATE TABLE "MatrixPengaturan" (
    "id" TEXT NOT NULL,
    "modul" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "aksi" JSONB NOT NULL,
    "cakupan" TEXT NOT NULL,
    "aktif" BOOLEAN NOT NULL DEFAULT true,
    "diubahOlehId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MatrixPengaturan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FlowPengaturan" (
    "id" TEXT NOT NULL,
    "modul" TEXT NOT NULL,
    "tahap" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "aksi" JSONB NOT NULL,
    "aktif" BOOLEAN NOT NULL DEFAULT true,
    "diubahOlehId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FlowPengaturan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MatrixPengaturan_modul_role_key" ON "MatrixPengaturan"("modul", "role");

-- CreateIndex
CREATE INDEX "MatrixPengaturan_modul_idx" ON "MatrixPengaturan"("modul");

-- CreateIndex
CREATE UNIQUE INDEX "FlowPengaturan_modul_tahap_role_key" ON "FlowPengaturan"("modul", "tahap", "role");

-- CreateIndex
CREATE INDEX "FlowPengaturan_modul_tahap_idx" ON "FlowPengaturan"("modul", "tahap");
