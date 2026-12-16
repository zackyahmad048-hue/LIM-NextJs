-- Panel panitia (akun PANITIA_SAFARI_DAERAH) boleh membaca baris panitianya
-- sendiri lewat tautan UserPanitia, supaya kode/bitcommittee tampil di dashboard
-- (sebelumnya hanya id mentah yang tampil karena policy select hanya mengizinkan
-- pengelola atau pembaca unit).
-- Hanya SELECT yang dilonggarkan; policy update/delete tetap sama.
-- Rollback: buat ulang policy panic_select tanpa clause UserPanitia.

DROP POLICY IF EXISTS "panitia_select" ON "PanitiaSafariDaerah";
CREATE POLICY "panitia_select" ON "PanitiaSafariDaerah"
    FOR SELECT
    USING (
        public.panitia_is_manager()
        OR public.panitia_can_read("unitId")
        OR id IN (SELECT public.safari_user_panitia_ids())
    );
