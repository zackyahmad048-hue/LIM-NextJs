-- ADR-020 (2026-12-18): buang entitas Jabatan (+ Bidang, PenugasanStruktural).
--   1. "Jabatan" tidak ada kebutuhan bisnis — "unit pelaksana" = modul yang
--      sudah ada (safari, pesantren-ramadan, wajib-khidmah, dst), jadi
--      penamaan jabatan tidak perlu tabel tersendiri.
--   2. "PenugasanStruktural" hanya ada untuk menugaskan user ke Jabatan; sudah
--      tidak menjadi sumber otorisasi (ADR-018 addendum, Owner 2026-12-15).
--   3. "Bidang" (9 baris BIDANG_PP dari ADR-018 PR-2) jadi yatim setelah Jabatan
--      dibuang; isinya diduplikasi oleh modul yang sudah ada.
-- ROLLBACK:
--   * jalankan file rollback.sql di folder migrasi ini (DDL persis seperti
--     struktur DB sebelum migrasi: kolom, FK, unique, dan index);
--   * isi ulang "Bidang" dengan 9 baris BIDANG_PP (prisma/seed-kepengurusan-data.ts
--     pada commit sebelum ADR-020).

DO $$
DECLARE n bigint;
BEGIN
  -- Role migrasi adalah pemilik tabel (neondb_owner); row_security=off memastikan
  -- FORCE RLS tidak menyaring hitungan.
  SET LOCAL row_security = off;

  SELECT count(*) INTO n FROM "PenugasanStruktural";
  IF n > 0 THEN
    RAISE EXCEPTION 'PenugasanStruktural tidak kosong (% baris): migrasi dibatalkan, jangan drop', n;
  END IF;

  SELECT count(*) INTO n FROM "Jabatan";
  IF n > 0 THEN
    RAISE EXCEPTION 'Jabatan tidak kosong (% baris): migrasi dibatalkan, jangan drop', n;
  END IF;

  SET LOCAL row_security = on;
END $$;

DROP TABLE "PenugasanStruktural";
DROP TABLE "Jabatan";
DROP TABLE "Bidang";
