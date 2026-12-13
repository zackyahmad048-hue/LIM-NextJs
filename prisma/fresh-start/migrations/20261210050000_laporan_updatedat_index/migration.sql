-- Indeks updatedAt untuk urutan terbaru & pagination sisi server (tahap skala data).
CREATE INDEX IF NOT EXISTS "LaporanSafariI_updatedAt_idx" ON "LaporanSafariI"("updatedAt");
CREATE INDEX IF NOT EXISTS "LaporanSafariII_updatedAt_idx" ON "LaporanSafariII"("updatedAt");
CREATE INDEX IF NOT EXISTS "LaporanSafariIII_updatedAt_idx" ON "LaporanSafariIII"("updatedAt");
CREATE INDEX IF NOT EXISTS "LaporanSafariIV_updatedAt_idx" ON "LaporanSafariIV"("updatedAt");
CREATE INDEX IF NOT EXISTS "LaporanSafariV_updatedAt_idx" ON "LaporanSafariV"("updatedAt");
