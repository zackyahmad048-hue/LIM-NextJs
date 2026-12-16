-- ADR-019 PR-6b fix: RLS Laporan I-V berbasis UserPanitia + pengetatan Basecamp/DelegasiSafari.
-- Keputusan Owner 2026-12-16 (ADR-019 §7): panitia hanya boleh mengisi panitianya sendiri;
-- pengurus PW/PC/PAC hanya membaca dalam cakupan unit; hanya pengelola yang memproses laporan.
-- Fungsi memakai pola PR-4 (panitia_is_manager/panitia_can_read/panitia_can_write).
-- Rollback: DROP POLICY *_tenant_* / *_panitia_* di bawah + DROP FUNCTION safari_*;
-- lalu buat ulang policy *_tenant_* dari migrasi 20261216090000.

CREATE OR REPLACE FUNCTION public.safari_panitia_unit(p_id text)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT "unitId" FROM public."PanitiaSafariDaerah" WHERE id = p_id
$$;

CREATE OR REPLACE FUNCTION public.safari_user_panitia_ids()
RETURNS SETOF text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT "panitiaSafariDaerahId"
    FROM public."UserPanitia"
    WHERE "userId" = current_setting('app.user_id', true)
$$;

-- Laporan I
DROP POLICY IF EXISTS "LaporanSafariI_tenant_select" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_insert" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_update" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_delete" ON "LaporanSafariI";
CREATE POLICY "LaporanSafariI_tenant_select" ON "LaporanSafariI" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariI_tenant_insert" ON "LaporanSafariI" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')));
CREATE POLICY "LaporanSafariI_tenant_update" ON "LaporanSafariI" FOR UPDATE USING (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status IN ('DRAFT', 'DIKIRIM') AND "catatanPenerimaan" IS NULL)));
CREATE POLICY "LaporanSafariI_tenant_delete" ON "LaporanSafariI" FOR DELETE USING (public.panitia_is_manager());

-- Laporan II
DROP POLICY IF EXISTS "LaporanSafariII_tenant_select" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_insert" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_update" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_delete" ON "LaporanSafariII";
CREATE POLICY "LaporanSafariII_tenant_select" ON "LaporanSafariII" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariII_tenant_insert" ON "LaporanSafariII" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')));
CREATE POLICY "LaporanSafariII_tenant_update" ON "LaporanSafariII" FOR UPDATE USING (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status IN ('DRAFT', 'DIKIRIM') AND "catatanPenerimaan" IS NULL)));
CREATE POLICY "LaporanSafariII_tenant_delete" ON "LaporanSafariII" FOR DELETE USING (public.panitia_is_manager());

-- Laporan III
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_select" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_insert" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_update" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_delete" ON "LaporanSafariIII";
CREATE POLICY "LaporanSafariIII_tenant_select" ON "LaporanSafariIII" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariIII_tenant_insert" ON "LaporanSafariIII" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')));
CREATE POLICY "LaporanSafariIII_tenant_update" ON "LaporanSafariIII" FOR UPDATE USING (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status IN ('DRAFT', 'DIKIRIM') AND "catatanPenerimaan" IS NULL)));
CREATE POLICY "LaporanSafariIII_tenant_delete" ON "LaporanSafariIII" FOR DELETE USING (public.panitia_is_manager());

-- Laporan IV
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_select" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_insert" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_update" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_delete" ON "LaporanSafariIV";
CREATE POLICY "LaporanSafariIV_tenant_select" ON "LaporanSafariIV" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariIV_tenant_insert" ON "LaporanSafariIV" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')));
CREATE POLICY "LaporanSafariIV_tenant_update" ON "LaporanSafariIV" FOR UPDATE USING (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status IN ('DRAFT', 'DIKIRIM') AND "catatanPenerimaan" IS NULL)));
CREATE POLICY "LaporanSafariIV_tenant_delete" ON "LaporanSafariIV" FOR DELETE USING (public.panitia_is_manager());

-- Laporan V
DROP POLICY IF EXISTS "LaporanSafariV_tenant_select" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_insert" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_update" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_delete" ON "LaporanSafariV";
CREATE POLICY "LaporanSafariV_tenant_select" ON "LaporanSafariV" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId"));
CREATE POLICY "LaporanSafariV_tenant_insert" ON "LaporanSafariV" FOR INSERT WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')));
CREATE POLICY "LaporanSafariV_tenant_update" ON "LaporanSafariV" FOR UPDATE USING (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')) WITH CHECK ("unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status IN ('DRAFT', 'DIKIRIM') AND "catatanPenerimaan" IS NULL)));
CREATE POLICY "LaporanSafariV_tenant_delete" ON "LaporanSafariV" FOR DELETE USING (public.panitia_is_manager());

-- Basecamp: baris legacy (panitia NULL) tetap seperti migrasi 20261209041000
-- (scope terautentikasi); baris ber-panitia hanya pengelola/panitia terpetakan.
DROP POLICY IF EXISTS "Basecamp_tenant_select" ON "Basecamp";
DROP POLICY IF EXISTS "Basecamp_tenant_insert" ON "Basecamp";
DROP POLICY IF EXISTS "Basecamp_tenant_update" ON "Basecamp";
DROP POLICY IF EXISTS "Basecamp_tenant_delete" ON "Basecamp";
CREATE POLICY "Basecamp_tenant_select" ON "Basecamp" FOR SELECT USING (
  ("panitiaSafariDaerahId" IS NULL AND current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))
  OR ("panitiaSafariDaerahId" IS NOT NULL AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) OR public.panitia_can_read("unitId")))
);
CREATE POLICY "Basecamp_tenant_insert" ON "Basecamp" FOR INSERT WITH CHECK (
  ("panitiaSafariDaerahId" IS NULL AND current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))
  OR ("panitiaSafariDaerahId" IS NOT NULL AND "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())))
);
CREATE POLICY "Basecamp_tenant_update" ON "Basecamp" FOR UPDATE USING (
  ("panitiaSafariDaerahId" IS NULL AND current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))
  OR ("panitiaSafariDaerahId" IS NOT NULL AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())))
) WITH CHECK (
  ("panitiaSafariDaerahId" IS NULL AND current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))
  OR ("panitiaSafariDaerahId" IS NOT NULL AND "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())))
);
CREATE POLICY "Basecamp_tenant_delete" ON "Basecamp" FOR DELETE USING (
  ("panitiaSafariDaerahId" IS NULL AND current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))
  OR ("panitiaSafariDaerahId" IS NOT NULL AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())))
);

-- DelegasiSafari: policy lama (PUSAT/unit/SELF) dipertahankan; tambah clause panitia terpetakan.
DROP POLICY IF EXISTS "DelegasiSafari_panitia_select" ON "DelegasiSafari";
DROP POLICY IF EXISTS "DelegasiSafari_panitia_insert" ON "DelegasiSafari";
DROP POLICY IF EXISTS "DelegasiSafari_panitia_update" ON "DelegasiSafari";
CREATE POLICY "DelegasiSafari_panitia_select" ON "DelegasiSafari" FOR SELECT USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()));
CREATE POLICY "DelegasiSafari_panitia_insert" ON "DelegasiSafari" FOR INSERT WITH CHECK (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()));
CREATE POLICY "DelegasiSafari_panitia_update" ON "DelegasiSafari" FOR UPDATE USING (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())) WITH CHECK (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()));
