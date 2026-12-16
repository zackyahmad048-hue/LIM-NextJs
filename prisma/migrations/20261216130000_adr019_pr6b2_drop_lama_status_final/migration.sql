-- ADR-019 PR-6b-2: drop kolom/tabel lama Safari, status laporan final (DRAFT -> DIKIRIM),
-- RLS jurnal ketat. Keputusan Owner 2026-12-16 (ADR-019 §8): istilah diterima/ditolak dicabut;
-- laporan DIKIRIM tidak bisa diedit siapa pun; koreksi hanya OWNER/ADMIN_SEKRETARIAT via hard DELETE.
-- ROLLBACK (data yang di-drop TIDAK bisa dikembalikan; tabel/kolom diverifikasi kosong oleh Owner):
--   * Laporan: kembalikan policy *_tenant_* dari migrasi 20261216120000 bila enum lama StatusLaporan5
--     dibuat ulang ('DRAFT','DIKIRIM','DITERIMA','DITOLAK'), kolom catatanPenerimaan ditambah,
--     status dikonversi balik, DROP TYPE "StatusLaporanSafari".
--   * Jurnal: tambah kembali kolom lama (kegiatan/jenisKegiatan/lokasi/jumlahJamaah/catatan/
--     dikirimKePusat/tanggalDikirim/dikirimOlehId + FK PengirimJurnal) dan enum JenisKegiatan/LokasiKegiatan;
--     policy *_tenant_* jurnal lama (EXISTS delegasi terlihat) dari 20261209041000.
--   * Laporan5: buat ulang tabel dari definisi schema sebelum migrasi ini (kosong saat drop).
--   * DROP trigger/fungsi/policy baru di bawah.

DO $$
DECLARE n bigint;
BEGIN
  -- Role migrasi adalah pemilik tabel (neondb_owner di Neon); row_security=off
  -- memastikan FORCE RLS tidak menyaring hitungan. Di-reset sebelum statement berikutnya.
  SET LOCAL row_security = off;
  SELECT count(*) INTO n FROM "Laporan5";
  IF n > 0 THEN RAISE EXCEPTION 'Laporan5 tidak kosong (% baris): migrasi dibatalkan, jangan drop', n; END IF;
  SELECT count(*) INTO n FROM "JurnalHarianSafari";
  IF n > 0 THEN RAISE EXCEPTION 'JurnalHarianSafari tidak kosong (% baris): migrasi dibatalkan', n; END IF;
  SELECT (SELECT count(*) FROM "LaporanSafariI") + (SELECT count(*) FROM "LaporanSafariII") + (SELECT count(*) FROM "LaporanSafariIII") + (SELECT count(*) FROM "LaporanSafariIV") + (SELECT count(*) FROM "LaporanSafariV") INTO n;
  IF n > 0 THEN RAISE EXCEPTION 'LaporanSafariI-V tidak kosong (% baris): migrasi dibatalkan', n; END IF;
  SET LOCAL row_security = on;
END $$;

DROP POLICY IF EXISTS "LaporanSafariI_tenant_select" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_insert" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_update" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_delete" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_select" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_insert" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_update" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_delete" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_select" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_insert" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_update" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_delete" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_select" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_insert" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_update" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_delete" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_select" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_insert" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_update" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_delete" ON "LaporanSafariV";

CREATE TYPE "StatusLaporanSafari" AS ENUM ('DRAFT', 'DIKIRIM');

ALTER TABLE "LaporanSafariI" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "LaporanSafariI" ALTER COLUMN "status" TYPE "StatusLaporanSafari" USING (CASE WHEN "status"::text = 'DRAFT' THEN 'DRAFT' ELSE 'DIKIRIM' END)::"StatusLaporanSafari";
ALTER TABLE "LaporanSafariI" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
ALTER TABLE "LaporanSafariI" DROP COLUMN "catatanPenerimaan";

ALTER TABLE "LaporanSafariII" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "LaporanSafariII" ALTER COLUMN "status" TYPE "StatusLaporanSafari" USING (CASE WHEN "status"::text = 'DRAFT' THEN 'DRAFT' ELSE 'DIKIRIM' END)::"StatusLaporanSafari";
ALTER TABLE "LaporanSafariII" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
ALTER TABLE "LaporanSafariII" DROP COLUMN "catatanPenerimaan";

ALTER TABLE "LaporanSafariIII" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "LaporanSafariIII" ALTER COLUMN "status" TYPE "StatusLaporanSafari" USING (CASE WHEN "status"::text = 'DRAFT' THEN 'DRAFT' ELSE 'DIKIRIM' END)::"StatusLaporanSafari";
ALTER TABLE "LaporanSafariIII" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
ALTER TABLE "LaporanSafariIII" DROP COLUMN "catatanPenerimaan";

ALTER TABLE "LaporanSafariIV" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "LaporanSafariIV" ALTER COLUMN "status" TYPE "StatusLaporanSafari" USING (CASE WHEN "status"::text = 'DRAFT' THEN 'DRAFT' ELSE 'DIKIRIM' END)::"StatusLaporanSafari";
ALTER TABLE "LaporanSafariIV" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
ALTER TABLE "LaporanSafariIV" DROP COLUMN "catatanPenerimaan";

ALTER TABLE "LaporanSafariV" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "LaporanSafariV" ALTER COLUMN "status" TYPE "StatusLaporanSafari" USING (CASE WHEN "status"::text = 'DRAFT' THEN 'DRAFT' ELSE 'DIKIRIM' END)::"StatusLaporanSafari";
ALTER TABLE "LaporanSafariV" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
ALTER TABLE "LaporanSafariV" DROP COLUMN "catatanPenerimaan";

ALTER TABLE "JurnalHarianSafari" DROP CONSTRAINT "JurnalHarianSafari_dikirimOlehId_fkey";
ALTER TABLE "JurnalHarianSafari" DROP COLUMN "catatan",
DROP COLUMN "dikirimKePusat",
DROP COLUMN "dikirimOlehId",
DROP COLUMN "jenisKegiatan",
DROP COLUMN "jumlahJamaah",
DROP COLUMN "kegiatan",
DROP COLUMN "lokasi",
DROP COLUMN "tanggalDikirim";
DROP TYPE "JenisKegiatan";
DROP TYPE "LokasiKegiatan";
DROP TABLE "Laporan5";
DROP TYPE "StatusLaporan5";

CREATE OR REPLACE FUNCTION public.safari_is_owner_sekretariat()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public."User" u
        WHERE u.id = current_setting('app.user_id', true)
          AND u.role::text IN ('OWNER', 'ADMIN_SEKRETARIAT')
    )
$$;

CREATE POLICY "LaporanSafariI_tenant_select" ON "LaporanSafariI" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariI_tenant_insert" ON "LaporanSafariI" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariI_tenant_update" ON "LaporanSafariI" FOR UPDATE USING (status = 'DRAFT' AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariI_tenant_delete" ON "LaporanSafariI" FOR DELETE USING ((status = 'DRAFT' AND public.panitia_is_manager()) OR (status = 'DIKIRIM' AND public.safari_is_owner_sekretariat()));

CREATE POLICY "LaporanSafariII_tenant_select" ON "LaporanSafariII" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariII_tenant_insert" ON "LaporanSafariII" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariII_tenant_update" ON "LaporanSafariII" FOR UPDATE USING (status = 'DRAFT' AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariII_tenant_delete" ON "LaporanSafariII" FOR DELETE USING ((status = 'DRAFT' AND public.panitia_is_manager()) OR (status = 'DIKIRIM' AND public.safari_is_owner_sekretariat()));

CREATE POLICY "LaporanSafariIII_tenant_select" ON "LaporanSafariIII" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariIII_tenant_insert" ON "LaporanSafariIII" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariIII_tenant_update" ON "LaporanSafariIII" FOR UPDATE USING (status = 'DRAFT' AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariIII_tenant_delete" ON "LaporanSafariIII" FOR DELETE USING ((status = 'DRAFT' AND public.panitia_is_manager()) OR (status = 'DIKIRIM' AND public.safari_is_owner_sekretariat()));

CREATE POLICY "LaporanSafariIV_tenant_select" ON "LaporanSafariIV" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariIV_tenant_insert" ON "LaporanSafariIV" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariIV_tenant_update" ON "LaporanSafariIV" FOR UPDATE USING (status = 'DRAFT' AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariIV_tenant_delete" ON "LaporanSafariIV" FOR DELETE USING ((status = 'DRAFT' AND public.panitia_is_manager()) OR (status = 'DIKIRIM' AND public.safari_is_owner_sekretariat()));

CREATE POLICY "LaporanSafariV_tenant_select" ON "LaporanSafariV" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariV_tenant_insert" ON "LaporanSafariV" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariV_tenant_update" ON "LaporanSafariV" FOR UPDATE USING (status = 'DRAFT' AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND status IN ('DRAFT', 'DIKIRIM') AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())));
CREATE POLICY "LaporanSafariV_tenant_delete" ON "LaporanSafariV" FOR DELETE USING ((status = 'DRAFT' AND public.panitia_is_manager()) OR (status = 'DIKIRIM' AND public.safari_is_owner_sekretariat()));

CREATE OR REPLACE FUNCTION public.safari_laporan_no_update_sent()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
BEGIN
  IF OLD.status = 'DIKIRIM' THEN
    RAISE EXCEPTION 'Laporan yang sudah DIKIRIM tidak dapat diubah';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS "LaporanSafariI_no_update_sent" ON "LaporanSafariI";
CREATE TRIGGER "LaporanSafariI_no_update_sent" BEFORE UPDATE ON "LaporanSafariI" FOR EACH ROW EXECUTE FUNCTION public.safari_laporan_no_update_sent();

DROP TRIGGER IF EXISTS "LaporanSafariII_no_update_sent" ON "LaporanSafariII";
CREATE TRIGGER "LaporanSafariII_no_update_sent" BEFORE UPDATE ON "LaporanSafariII" FOR EACH ROW EXECUTE FUNCTION public.safari_laporan_no_update_sent();

DROP TRIGGER IF EXISTS "LaporanSafariIII_no_update_sent" ON "LaporanSafariIII";
CREATE TRIGGER "LaporanSafariIII_no_update_sent" BEFORE UPDATE ON "LaporanSafariIII" FOR EACH ROW EXECUTE FUNCTION public.safari_laporan_no_update_sent();

DROP TRIGGER IF EXISTS "LaporanSafariIV_no_update_sent" ON "LaporanSafariIV";
CREATE TRIGGER "LaporanSafariIV_no_update_sent" BEFORE UPDATE ON "LaporanSafariIV" FOR EACH ROW EXECUTE FUNCTION public.safari_laporan_no_update_sent();

DROP TRIGGER IF EXISTS "LaporanSafariV_no_update_sent" ON "LaporanSafariV";
CREATE TRIGGER "LaporanSafariV_no_update_sent" BEFORE UPDATE ON "LaporanSafariV" FOR EACH ROW EXECUTE FUNCTION public.safari_laporan_no_update_sent();

-- RLS JurnalHarianSafari diperketat. Helper SECURITY DEFINER membaca DelegasiSafari
-- tanpa bergantung visibilitas RLS delegasi pemanggil (delegasi SELF tetap menemukan barisnya).
CREATE OR REPLACE FUNCTION public.safari_jurnal_can_read(p_delegasi_id text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT public.panitia_is_manager() OR EXISTS (
        SELECT 1 FROM public."DelegasiSafari" d
        WHERE d.id = p_delegasi_id
          AND (d."userId" = current_setting('app.user_id', true)
               OR d."panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())
               OR public.panitia_can_read(d."unitId"))
    )
$$;

CREATE OR REPLACE FUNCTION public.safari_jurnal_can_write(p_delegasi_id text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT public.panitia_is_manager() OR EXISTS (
        SELECT 1 FROM public."DelegasiSafari" d
        WHERE d.id = p_delegasi_id
          AND d."userId" = current_setting('app.user_id', true)
    )
$$;

DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_select" ON "JurnalHarianSafari";
DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_insert" ON "JurnalHarianSafari";
DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_update" ON "JurnalHarianSafari";
DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_delete" ON "JurnalHarianSafari";
CREATE POLICY "JurnalHarianSafari_tenant_select" ON "JurnalHarianSafari" FOR SELECT USING (public.safari_jurnal_can_read("delegasiId"));
CREATE POLICY "JurnalHarianSafari_tenant_insert" ON "JurnalHarianSafari" FOR INSERT WITH CHECK (public.safari_jurnal_can_write("delegasiId"));
CREATE POLICY "JurnalHarianSafari_tenant_update" ON "JurnalHarianSafari" FOR UPDATE USING (public.safari_jurnal_can_write("delegasiId")) WITH CHECK (public.safari_jurnal_can_write("delegasiId"));
CREATE POLICY "JurnalHarianSafari_tenant_delete" ON "JurnalHarianSafari" FOR DELETE USING (public.panitia_is_manager());
