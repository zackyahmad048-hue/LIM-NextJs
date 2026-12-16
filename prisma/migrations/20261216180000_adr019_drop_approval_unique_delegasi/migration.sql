-- ADR-019 tindak lanjut (2026-12-16):
--   1. Drop tabel "ApprovalJurnal" + enum "StatusApprovalJurnal" — modul approval jurnal
--      sudah dihapus dari kode (PR #79) dan tabelnya kosong.
--   2. Unique parsial "satu akun satu delegasi aktif" pada DelegasiSafari.userId
--      (WHERE deletedAt IS NULL). Prisma tidak bisa mengekspresikan unique parsial,
--      jadi index ini hanya ada di DB; pengecekan aplikasi tetap ada.
-- ROLLBACK:
--   * DROP INDEX "DelegasiSafari_userId_aktif_key";
--   * buat ulang tabel "ApprovalJurnal" (+ index delegasiId/approverRole, FK cascade)
--     dan enum "StatusApprovalJurnal" dari definisi schema sebelum migrasi ini
--     (0_init + 20261123103000_schema_hardening).

DO $$
DECLARE n bigint;
BEGIN
  -- Role migrasi adalah pemilik tabel (neondb_owner); row_security=off memastikan
  -- FORCE RLS tidak menyaring hitungan.
  SET LOCAL row_security = off;

  SELECT count(*) INTO n FROM "ApprovalJurnal";
  IF n > 0 THEN
    RAISE EXCEPTION 'ApprovalJurnal tidak kosong (% baris): migrasi dibatalkan, jangan drop', n;
  END IF;

  SELECT count(*) INTO n FROM (
    SELECT "userId" FROM "DelegasiSafari"
    WHERE "deletedAt" IS NULL
    GROUP BY "userId" HAVING count(*) > 1
  ) d;
  IF n > 0 THEN
    RAISE EXCEPTION 'Ada % akun dengan lebih dari satu delegasi aktif: unique userId dibatalkan', n;
  END IF;

  SET LOCAL row_security = on;
END $$;

DROP TABLE "ApprovalJurnal";
DROP TYPE "StatusApprovalJurnal";

CREATE UNIQUE INDEX "DelegasiSafari_userId_aktif_key"
  ON "DelegasiSafari" ("userId")
  WHERE "deletedAt" IS NULL;
