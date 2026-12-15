-- ADR-018 PR-4: RLS PanitiaSafariDaerah berbasis model role Owner 2026-12-15.
-- Sumber unit aktor: OrganizationalAccount (bukan PenugasanStruktural).
-- Pengelola panitia: OWNER, ADMIN_SEKRETARIAT, ADMIN_BIDANG_SAFARI (dari tabel
-- User berdasar app.user_id, BUKAN dari app.scope yang mencakup role lain).
-- Rollback: DROP POLICY panitia_* + buat ulang 4 policy PanitiaSafariDaerah_tenant_*
-- persis seperti di migrasi 20261214120000 (file migrasi lama tidak diubah).

CREATE OR REPLACE FUNCTION public.panitia_is_manager()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public."User" u
        WHERE u.id = current_setting('app.user_id', true)
          AND u.role::text IN ('OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI')
    )
$$;

CREATE OR REPLACE FUNCTION public.panitia_actor_unit_id()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT oa."unitId"
    FROM public."OrganizationalAccount" oa
    WHERE oa."userId" = current_setting('app.user_id', true)
$$;

CREATE OR REPLACE FUNCTION public.panitia_can_read(target_unit_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT public.panitia_is_manager()
        OR (
            target_unit_id IS NOT NULL
            AND public.panitia_actor_unit_id() IS NOT NULL
            AND (
                target_unit_id = public.panitia_actor_unit_id()
                OR EXISTS (
                    WITH RECURSIVE ancestors(unit_id, depth) AS (
                        SELECT u."parentId", 1
                        FROM public."UnitOrganisasi" u
                        WHERE u.id = target_unit_id
                        UNION ALL
                        SELECT p."parentId", a.depth + 1
                        FROM public."UnitOrganisasi" p
                        JOIN ancestors a ON p.id = a.unit_id
                        -- depth < 20: pengaman anti-lingkaran; organisasi nyata hanya ~4 tingkat.
                        WHERE a.depth < 20 AND p."parentId" IS NOT NULL
                    )
                    SELECT 1 FROM ancestors
                    WHERE unit_id = public.panitia_actor_unit_id()
                )
            )
        )
$$;

CREATE OR REPLACE FUNCTION public.panitia_can_write(target_unit_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT public.panitia_is_manager()
        OR (
            target_unit_id IS NOT NULL
            AND target_unit_id = public.panitia_actor_unit_id()
        )
$$;

ALTER TABLE "PanitiaSafariDaerah" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PanitiaSafariDaerah" FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "PanitiaSafariDaerah_tenant_select" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "PanitiaSafariDaerah_tenant_insert" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "PanitiaSafariDaerah_tenant_update" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "PanitiaSafariDaerah_tenant_delete" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "panitia_select" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "panitia_insert" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "panitia_update" ON "PanitiaSafariDaerah";
DROP POLICY IF EXISTS "panitia_delete" ON "PanitiaSafariDaerah";

CREATE POLICY "panitia_select" ON "PanitiaSafariDaerah"
    FOR SELECT
    USING (public.panitia_is_manager() OR public.panitia_can_read("unitId"));

CREATE POLICY "panitia_insert" ON "PanitiaSafariDaerah"
    FOR INSERT
    WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));

CREATE POLICY "panitia_update" ON "PanitiaSafariDaerah"
    FOR UPDATE
    USING (public.panitia_is_manager() OR public.panitia_can_write("unitId"))
    WITH CHECK (public.panitia_is_manager() OR public.panitia_can_write("unitId"));

CREATE POLICY "panitia_delete" ON "PanitiaSafariDaerah"
    FOR DELETE
    USING (public.panitia_is_manager());
