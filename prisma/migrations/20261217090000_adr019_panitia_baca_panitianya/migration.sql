-- Panel panitia (akun PANITIA_SAFARI_DAERAH) boleh membaca baris panitianya
-- sendiri lewat tautan UserPanitia, supaya kode panitia tampil di dashboard.
-- Hanya SELECT yang dilonggarkan; policy update/delete tetap sama.
-- Rollback:
--   DROP POLICY "panitia_select" ON "PanitiaSafariDaerah";
--   CREATE POLICY "panitia_select" ON "PanitiaSafariDaerah"
--       FOR SELECT
--       USING (public.panitia_is_manager() OR public.panitia_can_read("unitId"));

DROP POLICY IF EXISTS "panitia_select" ON "PanitiaSafariDaerah";
CREATE POLICY "panitia_select" ON "PanitiaSafariDaerah"
    FOR SELECT
    USING (
        public.panitia_is_manager()
        OR public.panitia_can_read("unitId")
        OR id IN (SELECT public.safari_user_panitia_ids())
    );
