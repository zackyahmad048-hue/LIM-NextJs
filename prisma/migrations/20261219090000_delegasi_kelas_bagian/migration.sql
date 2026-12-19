-- Revisi profil delegasi: Kelas + Bagian (aditif, tanpa DROP/ubah kolom lama).
-- Indeks parsial DelegasiSafari_userId_aktif_key (hanya ada di DB) TIDAK disentuh.
ALTER TABLE "DelegasiSafari" ADD COLUMN "kelas" TEXT;
ALTER TABLE "DelegasiSafari" ADD COLUMN "bagian" TEXT;

CREATE INDEX "DelegasiSafari_kelas_idx" ON "DelegasiSafari"("kelas");
