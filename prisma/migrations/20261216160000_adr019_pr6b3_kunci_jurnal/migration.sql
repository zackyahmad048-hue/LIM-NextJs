-- ADR-019 PR-6b-3: kunci jurnal E-Jurnal di RLS.
-- Keputusan Owner 2026-12-16: jurnal langsung kirim (tanpa draft/status).
-- Setelah tersimpan delegasi tidak bisa mengedit. Pengelola (OWNER,
-- ADMIN_SEKRETARIAT, ADMIN_BIDANG_SAFARI) boleh CREATE/READ/UPDATE.
-- DELETE (hard, koreksi) hanya OWNER/ADMIN_SEKRETARIAT; ADMIN_BIDANG_SAFARI tidak boleh.
-- Panitia dan PW/PC/PAC tetap hanya membaca dalam cakupan (policy SELECT tidak berubah).
-- Soft-delete: dipilih trigger pengaman (bukan hard-delete-only) — perubahan deletedAt
-- hanya boleh OWNER/ADMIN_SEKRETARIAT, sehingga ADMIN_BIDANG_SAFARI tidak bisa
-- soft-delete lewat UPDATE padahal policy UPDATE mengizinkan pengelola.
-- FK: tidak ada tabel lain yang mereferensikan JurnalHarianSafari.id
-- (ApprovalJurnal hanya FK ke DelegasiSafari), jadi hard delete tidak tertahan.
-- ROLLBACK: DROP TRIGGER + fungsi di bawah; buat ulang policy JurnalHarianSafari_tenant_*
-- dari migrasi 20261216130000.

DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_select" ON "JurnalHarianSafari";
DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_insert" ON "JurnalHarianSafari";
DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_update" ON "JurnalHarianSafari";
DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_delete" ON "JurnalHarianSafari";

CREATE POLICY "JurnalHarianSafari_tenant_select" ON "JurnalHarianSafari" FOR SELECT USING (public.safari_jurnal_can_read("delegasiId"));
CREATE POLICY "JurnalHarianSafari_tenant_insert" ON "JurnalHarianSafari" FOR INSERT WITH CHECK (public.safari_jurnal_can_write("delegasiId"));
CREATE POLICY "JurnalHarianSafari_tenant_update" ON "JurnalHarianSafari" FOR UPDATE USING (public.panitia_is_manager()) WITH CHECK (public.panitia_is_manager());
CREATE POLICY "JurnalHarianSafari_tenant_delete" ON "JurnalHarianSafari" FOR DELETE USING (public.safari_is_owner_sekretariat());

CREATE OR REPLACE FUNCTION public.safari_jurnal_guard_update()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
BEGIN
  IF NEW."delegasiId" IS DISTINCT FROM OLD."delegasiId" OR NEW.tanggal IS DISTINCT FROM OLD.tanggal THEN
    RAISE EXCEPTION 'Identitas jurnal (delegasi, tanggal) tidak dapat diubah';
  END IF;
  IF NEW."deletedAt" IS DISTINCT FROM OLD."deletedAt" AND NOT public.safari_is_owner_sekretariat() THEN
    RAISE EXCEPTION 'Hanya OWNER atau ADMIN_SEKRETARIAT yang dapat mengubah status hapus jurnal';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS "JurnalHarianSafari_guard_update" ON "JurnalHarianSafari";
CREATE TRIGGER "JurnalHarianSafari_guard_update" BEFORE UPDATE ON "JurnalHarianSafari" FOR EACH ROW EXECUTE FUNCTION public.safari_jurnal_guard_update();
