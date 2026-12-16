-- ADR-019: flag wajib ganti sandi pertama untuk akun delegasi baru.
-- Aditif, default false, tidak mengubah data yang ada.
-- Rollback:
--   ALTER TABLE "User" DROP COLUMN "mustChangePassword";

ALTER TABLE "User" ADD COLUMN "mustChangePassword" BOOLEAN NOT NULL DEFAULT false;
