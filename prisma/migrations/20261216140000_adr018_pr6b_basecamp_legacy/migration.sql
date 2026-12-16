-- ADR-019 PR-6b fix 2: celah legacy Basecamp.
-- Basecamp adalah item panitia (form Laporan I), bukan data umum. Cabang legacy
-- (panitiaSafariDaerahId IS NULL) hanya boleh untuk SELECT oleh scope terautentikasi.
-- Baris legacy hanya boleh dibuat/diubah/dihapus pengelola; non-pengelola wajib
-- berpanitia dan unitId harus sama dengan unit panitianya.
-- Rollback: buat ulang policy Basecamp_tenant_* dari migrasi 20261216120000.

DROP POLICY IF EXISTS "Basecamp_tenant_insert" ON "Basecamp";
DROP POLICY IF EXISTS "Basecamp_tenant_update" ON "Basecamp";
DROP POLICY IF EXISTS "Basecamp_tenant_delete" ON "Basecamp";

CREATE POLICY "Basecamp_tenant_insert" ON "Basecamp" FOR INSERT WITH CHECK (
  (public.panitia_is_manager() AND "panitiaSafariDaerahId" IS NULL)
  OR ("panitiaSafariDaerahId" IS NOT NULL AND "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())))
);

CREATE POLICY "Basecamp_tenant_update" ON "Basecamp" FOR UPDATE USING (
  public.panitia_is_manager()
  OR ("panitiaSafariDaerahId" IS NOT NULL AND "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
) WITH CHECK (
  (public.panitia_is_manager() AND "panitiaSafariDaerahId" IS NULL)
  OR ("panitiaSafariDaerahId" IS NOT NULL AND "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId") AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())))
);

CREATE POLICY "Basecamp_tenant_delete" ON "Basecamp" FOR DELETE USING (
  public.panitia_is_manager()
  OR ("panitiaSafariDaerahId" IS NOT NULL AND "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);
