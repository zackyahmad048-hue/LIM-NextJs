-- ADR-021: hapus tabel lama TitikMukim, TitikDakwah, Mediator, DelegasiMediator
-- dan kolom FK titikMukimId/titikDakwahId dari DelegasiSafari.
-- Titik & mediator kini teks di profil DelegasiSafari (ADR-018/019).
-- Guard data: gagal bila belum tercermin ke kolom teks.
-- Indeks parsial DelegasiSafari_userId_aktif_key TIDAK disentuh.

-- (a) Guard data: RAISE EXCEPTION (membatalkan migrasi) bila ada data yang
-- belum dicor ke kolom teks, dengan jumlah barisnya di pesan.
DO $$
DECLARE
  n_mukim integer;
  n_dakwah integer;
  n_link integer;
  n_registry integer;
BEGIN
  SELECT count(*) INTO n_mukim
  FROM "DelegasiSafari"
  WHERE "titikMukimId" IS NOT NULL
    AND ("titikMukim" IS NULL OR btrim("titikMukim") = '');

  IF n_mukim > 0 THEN
    RAISE EXCEPTION 'ADR-021: % baris DelegasiSafari punya titikMukimId tetapi kolom teks titikMukim kosong. Salin dulu ke teks sebelum drop.', n_mukim;
  END IF;

  SELECT count(*) INTO n_dakwah
  FROM "DelegasiSafari"
  WHERE "titikDakwahId" IS NOT NULL
    AND ("titikDakwah" IS NULL OR btrim("titikDakwah") = '');

  IF n_dakwah > 0 THEN
    RAISE EXCEPTION 'ADR-021: % baris DelegasiSafari punya titikDakwahId tetapi kolom teks titikDakwah kosong. Salin dulu ke teks sebelum drop.', n_dakwah;
  END IF;

  SELECT count(*) INTO n_link
  FROM "DelegasiMediator" dm
  JOIN "DelegasiSafari" d ON d."id" = dm."delegasiId"
  JOIN "Mediator" m ON m."id" = dm."mediatorId"
  WHERE d."namaMediator" IS NULL
     OR btrim(d."namaMediator") = ''
     OR position(lower(m."nama") in lower(d."namaMediator")) = 0;

  IF n_link > 0 THEN
    RAISE EXCEPTION 'ADR-021: % tautan DelegasiMediator belum tercermin di namaMediator delegasinya. Salin dulu ke teks sebelum drop.', n_link;
  END IF;

  -- Registry Mediator tanpa tautan tidak membawa data yang harus diselamatkan;
  -- cukup tinggalkan jejak di log migrasi.
  SELECT count(*) INTO n_registry FROM "Mediator";
  IF n_registry > 0 THEN
    RAISE NOTICE 'ADR-021: % baris Mediator diabaikan (registry lama, tanpa data yang harus diselamatkan).', n_registry;
  END IF;
END
$$;

-- (b) Policy tabel lama (dibuat 20261209041000_f5_safari_rls, diperbarui
-- 20261217130000_adr019_pendukung_rls).
DROP POLICY IF EXISTS "TitikMukim_tenant_select" ON "TitikMukim";
DROP POLICY IF EXISTS "TitikMukim_tenant_insert" ON "TitikMukim";
DROP POLICY IF EXISTS "TitikMukim_tenant_update" ON "TitikMukim";
DROP POLICY IF EXISTS "TitikMukim_tenant_delete" ON "TitikMukim";
DROP POLICY IF EXISTS "TitikDakwah_tenant_select" ON "TitikDakwah";
DROP POLICY IF EXISTS "TitikDakwah_tenant_insert" ON "TitikDakwah";
DROP POLICY IF EXISTS "TitikDakwah_tenant_update" ON "TitikDakwah";
DROP POLICY IF EXISTS "TitikDakwah_tenant_delete" ON "TitikDakwah";
DROP POLICY IF EXISTS "Mediator_tenant_select" ON "Mediator";
DROP POLICY IF EXISTS "Mediator_tenant_insert" ON "Mediator";
DROP POLICY IF EXISTS "Mediator_tenant_update" ON "Mediator";
DROP POLICY IF EXISTS "Mediator_tenant_delete" ON "Mediator";
DROP POLICY IF EXISTS "DelegasiMediator_tenant_select" ON "DelegasiMediator";
DROP POLICY IF EXISTS "DelegasiMediator_tenant_insert" ON "DelegasiMediator";
DROP POLICY IF EXISTS "DelegasiMediator_tenant_update" ON "DelegasiMediator";
DROP POLICY IF EXISTS "DelegasiMediator_tenant_delete" ON "DelegasiMediator";

-- (c) Tabel penghubung dulu: melepas FK ke DelegasiSafari dan Mediator.
DROP TABLE "DelegasiMediator";

-- (d) Kolom FK di DelegasiSafari (FK, unique, dan index kolom ikut hilang).
ALTER TABLE "DelegasiSafari" DROP COLUMN "titikMukimId";
ALTER TABLE "DelegasiSafari" DROP COLUMN "titikDakwahId";

-- (e) Tabel inti. TitikDakwah sebelum TitikMukim (masih merujuk).
DROP TABLE "TitikDakwah";
DROP TABLE "TitikMukim";
DROP TABLE "Mediator";

-- (f) Enum yatim. Postgres TIDAK menghapus tipe enum saat DROP TABLE,
-- jadi ketiganya dilepas eksplisit (tanpa CASCADE).
DROP TYPE IF EXISTS "TipeDakwah";
DROP TYPE IF EXISTS "JenisMediator";
DROP TYPE IF EXISTS "StatusMediator";
