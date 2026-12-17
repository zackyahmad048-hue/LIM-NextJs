-- ADR-019 pendukung: RLS TitikMukim, TitikDakwah, Mediator, LaporanSidak,
-- DelegasiMediator, DelegasiBasecamp mengikuti pola ADR-018 PR-4 (pengelola
-- semua; panitia unitnya; PW/PC/PAC dalam cakupan unit; delegasi seperlunya).
-- Policy lama *_tenant_* (20261209041000_f5_safari_rls) diganti definisinya;
-- nama policy dipertahankan. Tanpa perubahan data.
-- Rollback: DROP policy baru di bawah dan buat ulang definisi *_tenant_*
-- dari migration 20261209041000_f5_safari_rls.

-- Unit aktor: OrganizationalAccount, lalu unit panitia (UserPanitia), lalu
-- unit delegasi aktifnya. Delegasi tidak punya OrganizationalAccount.
CREATE OR REPLACE FUNCTION public.safari_actor_unit_id()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT COALESCE(
        (SELECT oa."unitId" FROM public."OrganizationalAccount" oa
         WHERE oa."userId" = current_setting('app.user_id', true)),
        (SELECT p."unitId" FROM public."UserPanitia" up
         JOIN public."PanitiaSafariDaerah" p ON p.id = up."panitiaSafariDaerahId"
         WHERE up."userId" = current_setting('app.user_id', true)),
        (SELECT d."unitId" FROM public."DelegasiSafari" d
         WHERE d."userId" = current_setting('app.user_id', true) AND d."deletedAt" IS NULL
         LIMIT 1)
    )
$$;

-- Baca unit: pengelola, unit sendiri, atau unit aktor adalah leluhur target.
CREATE OR REPLACE FUNCTION public.safari_can_read_unit(target_unit_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT public.panitia_is_manager()
        OR (
            target_unit_id IS NOT NULL
            AND public.safari_actor_unit_id() IS NOT NULL
            AND (
                target_unit_id = public.safari_actor_unit_id()
                OR EXISTS (
                    WITH RECURSIVE ancestors(unit_id, depth) AS (
                        SELECT u."parentId", 1
                        FROM public."UnitOrganisasi" u
                        WHERE u.id = target_unit_id
                        UNION ALL
                        SELECT p."parentId", a.depth + 1
                        FROM public."UnitOrganisasi" p
                        JOIN ancestors a ON p.id = a.unit_id
                        WHERE a.depth < 20 AND p."parentId" IS NOT NULL
                    )
                    SELECT 1 FROM ancestors
                    WHERE unit_id = public.safari_actor_unit_id()
                )
            )
        )
$$;

-- Tautan delegasi: baca untuk pengelola, delegasi sendiri, panitia pemilik,
-- dan aktor dalam cakupan unit delegasi (PW/PC/PAC).
CREATE OR REPLACE FUNCTION public.safari_delegasi_can_read(p_delegasi_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT public.panitia_is_manager() OR EXISTS (
        SELECT 1 FROM public."DelegasiSafari" d
        WHERE d.id = p_delegasi_id AND (
            d."userId" = current_setting('app.user_id', true)
            OR d."panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())
            OR public.safari_can_read_unit(d."unitId")
        )
    )
$$;

-- Tautan delegasi: kelola hanya pengelola dan panitia pemilik delegasi.
CREATE OR REPLACE FUNCTION public.safari_delegasi_can_manage(p_delegasi_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT public.panitia_is_manager() OR EXISTS (
        SELECT 1 FROM public."DelegasiSafari" d
        WHERE d.id = p_delegasi_id
          AND d."panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())
    )
$$;

-- Laporan sidak: pengelola, atau PW/PC/PAC dalam cakupan unit delegasi.
-- Panitia dan delegasi tidak membaca sidak.
CREATE OR REPLACE FUNCTION public.safari_sidak_can_access(p_delegasi_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT public.panitia_is_manager() OR EXISTS (
        SELECT 1 FROM public."User" u
        JOIN public."DelegasiSafari" d ON d.id = p_delegasi_id
        WHERE u.id = current_setting('app.user_id', true)
          AND u.role::text IN ('PW', 'PC', 'PAC')
          AND public.safari_can_read_unit(d."unitId")
    )
$$;

ALTER TABLE "TitikMukim" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "TitikMukim" FORCE ROW LEVEL SECURITY;
ALTER TABLE "TitikDakwah" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "TitikDakwah" FORCE ROW LEVEL SECURITY;
ALTER TABLE "Mediator" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Mediator" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSidak" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSidak" FORCE ROW LEVEL SECURITY;
ALTER TABLE "DelegasiMediator" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "DelegasiMediator" FORCE ROW LEVEL SECURITY;
ALTER TABLE "DelegasiBasecamp" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "DelegasiBasecamp" FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "TitikMukim_tenant_select" ON "TitikMukim";
DROP POLICY IF EXISTS "TitikMukim_tenant_insert" ON "TitikMukim";
DROP POLICY IF EXISTS "TitikMukim_tenant_update" ON "TitikMukim";
DROP POLICY IF EXISTS "TitikMukim_tenant_delete" ON "TitikMukim";
CREATE POLICY "TitikMukim_tenant_select" ON "TitikMukim"
    FOR SELECT
    USING (public.panitia_is_manager() OR public.safari_can_read_unit("unitId"));
CREATE POLICY "TitikMukim_tenant_insert" ON "TitikMukim"
    FOR INSERT
    WITH CHECK (
        public.panitia_is_manager()
        OR (
            "unitId" IS NOT NULL
            AND "unitId" = public.safari_actor_unit_id()
            AND EXISTS (
                SELECT 1 FROM public."User" u
                WHERE u.id = current_setting('app.user_id', true)
                  AND u.role::text IN ('PW', 'PC', 'PAC', 'PANITIA_SAFARI_DAERAH')
            )
        )
    );
CREATE POLICY "TitikMukim_tenant_update" ON "TitikMukim"
    FOR UPDATE
    USING (
        public.panitia_is_manager()
        OR (
            "unitId" IS NOT NULL
            AND "unitId" = public.safari_actor_unit_id()
            AND EXISTS (
                SELECT 1 FROM public."User" u
                WHERE u.id = current_setting('app.user_id', true)
                  AND u.role::text IN ('PW', 'PC', 'PAC', 'PANITIA_SAFARI_DAERAH')
            )
        )
    )
    WITH CHECK (
        public.panitia_is_manager()
        OR (
            "unitId" IS NOT NULL
            AND "unitId" = public.safari_actor_unit_id()
            AND EXISTS (
                SELECT 1 FROM public."User" u
                WHERE u.id = current_setting('app.user_id', true)
                  AND u.role::text IN ('PW', 'PC', 'PAC', 'PANITIA_SAFARI_DAERAH')
            )
        )
    );
CREATE POLICY "TitikMukim_tenant_delete" ON "TitikMukim"
    FOR DELETE
    USING (public.panitia_is_manager());

DROP POLICY IF EXISTS "TitikDakwah_tenant_select" ON "TitikDakwah";
DROP POLICY IF EXISTS "TitikDakwah_tenant_insert" ON "TitikDakwah";
DROP POLICY IF EXISTS "TitikDakwah_tenant_update" ON "TitikDakwah";
DROP POLICY IF EXISTS "TitikDakwah_tenant_delete" ON "TitikDakwah";
CREATE POLICY "TitikDakwah_tenant_select" ON "TitikDakwah"
    FOR SELECT
    USING (public.panitia_is_manager() OR public.safari_can_read_unit("unitId"));
CREATE POLICY "TitikDakwah_tenant_insert" ON "TitikDakwah"
    FOR INSERT
    WITH CHECK (
        public.panitia_is_manager()
        OR (
            "unitId" IS NOT NULL
            AND "unitId" = public.safari_actor_unit_id()
            AND EXISTS (
                SELECT 1 FROM public."User" u
                WHERE u.id = current_setting('app.user_id', true)
                  AND u.role::text IN ('PW', 'PC', 'PAC', 'PANITIA_SAFARI_DAERAH')
            )
        )
    );
CREATE POLICY "TitikDakwah_tenant_update" ON "TitikDakwah"
    FOR UPDATE
    USING (
        public.panitia_is_manager()
        OR (
            "unitId" IS NOT NULL
            AND "unitId" = public.safari_actor_unit_id()
            AND EXISTS (
                SELECT 1 FROM public."User" u
                WHERE u.id = current_setting('app.user_id', true)
                  AND u.role::text IN ('PW', 'PC', 'PAC', 'PANITIA_SAFARI_DAERAH')
            )
        )
    )
    WITH CHECK (
        public.panitia_is_manager()
        OR (
            "unitId" IS NOT NULL
            AND "unitId" = public.safari_actor_unit_id()
            AND EXISTS (
                SELECT 1 FROM public."User" u
                WHERE u.id = current_setting('app.user_id', true)
                  AND u.role::text IN ('PW', 'PC', 'PAC', 'PANITIA_SAFARI_DAERAH')
            )
        )
    );
CREATE POLICY "TitikDakwah_tenant_delete" ON "TitikDakwah"
    FOR DELETE
    USING (public.panitia_is_manager());

DROP POLICY IF EXISTS "Mediator_tenant_select" ON "Mediator";
DROP POLICY IF EXISTS "Mediator_tenant_insert" ON "Mediator";
DROP POLICY IF EXISTS "Mediator_tenant_update" ON "Mediator";
DROP POLICY IF EXISTS "Mediator_tenant_delete" ON "Mediator";
CREATE POLICY "Mediator_tenant_select" ON "Mediator"
    FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public."User" u
            WHERE u.id = current_setting('app.user_id', true)
              AND u.role::text IN ('OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PAC', 'PANITIA_SAFARI_DAERAH', 'DELEGASI_SAFARI_DAERAH')
        )
    );
CREATE POLICY "Mediator_tenant_insert" ON "Mediator"
    FOR INSERT
    WITH CHECK (
        public.panitia_is_manager()
        OR EXISTS (
            SELECT 1 FROM public."OrganizationalAccount" oa
            WHERE oa."userId" = current_setting('app.user_id', true)
        )
        OR EXISTS (
            SELECT 1 FROM public."UserPanitia" up
            WHERE up."userId" = current_setting('app.user_id', true)
        )
    );
CREATE POLICY "Mediator_tenant_update" ON "Mediator"
    FOR UPDATE
    USING (public.panitia_is_manager())
    WITH CHECK (public.panitia_is_manager());
CREATE POLICY "Mediator_tenant_delete" ON "Mediator"
    FOR DELETE
    USING (public.panitia_is_manager());

DROP POLICY IF EXISTS "LaporanSidak_tenant_select" ON "LaporanSidak";
DROP POLICY IF EXISTS "LaporanSidak_tenant_insert" ON "LaporanSidak";
DROP POLICY IF EXISTS "LaporanSidak_tenant_update" ON "LaporanSidak";
DROP POLICY IF EXISTS "LaporanSidak_tenant_delete" ON "LaporanSidak";
CREATE POLICY "LaporanSidak_tenant_select" ON "LaporanSidak"
    FOR SELECT
    USING (public.safari_sidak_can_access("delegasiId"));
CREATE POLICY "LaporanSidak_tenant_insert" ON "LaporanSidak"
    FOR INSERT
    WITH CHECK (public.safari_sidak_can_access("delegasiId"));
CREATE POLICY "LaporanSidak_tenant_update" ON "LaporanSidak"
    FOR UPDATE
    USING (public.safari_sidak_can_access("delegasiId"))
    WITH CHECK (public.safari_sidak_can_access("delegasiId"));
CREATE POLICY "LaporanSidak_tenant_delete" ON "LaporanSidak"
    FOR DELETE
    USING (public.panitia_is_manager());

DROP POLICY IF EXISTS "DelegasiMediator_tenant_select" ON "DelegasiMediator";
DROP POLICY IF EXISTS "DelegasiMediator_tenant_insert" ON "DelegasiMediator";
DROP POLICY IF EXISTS "DelegasiMediator_tenant_update" ON "DelegasiMediator";
DROP POLICY IF EXISTS "DelegasiMediator_tenant_delete" ON "DelegasiMediator";
CREATE POLICY "DelegasiMediator_tenant_select" ON "DelegasiMediator"
    FOR SELECT
    USING (public.safari_delegasi_can_read("delegasiId"));
CREATE POLICY "DelegasiMediator_tenant_insert" ON "DelegasiMediator"
    FOR INSERT
    WITH CHECK (public.safari_delegasi_can_manage("delegasiId"));
CREATE POLICY "DelegasiMediator_tenant_update" ON "DelegasiMediator"
    FOR UPDATE
    USING (public.safari_delegasi_can_manage("delegasiId"))
    WITH CHECK (public.safari_delegasi_can_manage("delegasiId"));
CREATE POLICY "DelegasiMediator_tenant_delete" ON "DelegasiMediator"
    FOR DELETE
    USING (public.safari_delegasi_can_manage("delegasiId"));

DROP POLICY IF EXISTS "DelegasiBasecamp_tenant_select" ON "DelegasiBasecamp";
DROP POLICY IF EXISTS "DelegasiBasecamp_tenant_insert" ON "DelegasiBasecamp";
DROP POLICY IF EXISTS "DelegasiBasecamp_tenant_update" ON "DelegasiBasecamp";
DROP POLICY IF EXISTS "DelegasiBasecamp_tenant_delete" ON "DelegasiBasecamp";
CREATE POLICY "DelegasiBasecamp_tenant_select" ON "DelegasiBasecamp"
    FOR SELECT
    USING (public.safari_delegasi_can_read("delegasiId"));
CREATE POLICY "DelegasiBasecamp_tenant_insert" ON "DelegasiBasecamp"
    FOR INSERT
    WITH CHECK (public.safari_delegasi_can_manage("delegasiId"));
CREATE POLICY "DelegasiBasecamp_tenant_update" ON "DelegasiBasecamp"
    FOR UPDATE
    USING (public.safari_delegasi_can_manage("delegasiId"))
    WITH CHECK (public.safari_delegasi_can_manage("delegasiId"));
CREATE POLICY "DelegasiBasecamp_tenant_delete" ON "DelegasiBasecamp"
    FOR DELETE
    USING (public.safari_delegasi_can_manage("delegasiId"));
