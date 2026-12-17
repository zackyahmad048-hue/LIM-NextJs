-- ADR-019 rework: titik mukim/dakwah delegasi menjadi kolom teks profil.
-- Aditif: tambah kolom teks; FK lama menjadi nullable. Kolom/tabel lama TIDAK
-- dihapus (penghapusan tabel = PR terpisah). Backfill teks dari nama titik
-- lama hanya bila kolom teks masih NULL.
-- Rollback: ALTER TABLE "DelegasiSafari" DROP COLUMN "titikMukim", DROP COLUMN "titikDakwah";
-- (setelah itu kembalikan NOT NULL pada "titikMukimId"/"titikDakwahId" bila perlu)

ALTER TABLE "DelegasiSafari" ADD COLUMN "titikMukim" TEXT;
ALTER TABLE "DelegasiSafari" ADD COLUMN "titikDakwah" TEXT;
ALTER TABLE "DelegasiSafari" ALTER COLUMN "titikMukimId" DROP NOT NULL;
ALTER TABLE "DelegasiSafari" ALTER COLUMN "titikDakwahId" DROP NOT NULL;

UPDATE "DelegasiSafari" d
SET "titikMukim" = tm.nama
FROM "TitikMukim" tm
WHERE d."titikMukimId" = tm.id AND d."titikMukim" IS NULL;

UPDATE "DelegasiSafari" d
SET "titikDakwah" = td.nama
FROM "TitikDakwah" td
WHERE d."titikDakwahId" = td.id AND d."titikDakwah" IS NULL;
