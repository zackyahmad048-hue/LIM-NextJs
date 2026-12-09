-- ADR-015 (Owner memilih FORCE RLS):
-- App menyetel app.actor_email + app.actor_role per transaksi
-- (modules/fresh-start/infrastructure/fresh-actor.ts).
-- Bypass hanya untuk seed/migrasi manual: app.bypass_rls = 'on' di dalam transaksi.
-- Enforcement hanya mengikat koneksi role NON-bypass: neondb_owner Neon
-- ber-atribut BYPASSRLS sehingga policy tidak mengikatnya. Aktifkan dengan
-- menghubungkan app sebagai role read_write terpisah (lim_fresh_app) —
-- FRESH_DATABASE_URL production diganti owner ke kredensial role tsb
-- SETELAH kode app dengan wrapper aktor ter-deploy.
-- Fungsi SECURITY DEFINER menghindari rekursi policy pada tabel Akun;
-- row_security dipulihkan ke nilai semula sebelum fungsi kembali.

CREATE OR REPLACE FUNCTION public.fresh_is_bypass()
RETURNS boolean
LANGUAGE sql STABLE
AS $func$
  SELECT coalesce(NULLIF(current_setting('app.bypass_rls', true), ''), 'off') = 'on'
$func$;

CREATE OR REPLACE FUNCTION public.fresh_actor_email()
RETURNS text
LANGUAGE sql STABLE
AS $func$
  SELECT NULLIF(current_setting('app.actor_email', true), '')
$func$;

CREATE OR REPLACE FUNCTION public.fresh_actor_role()
RETURNS text
LANGUAGE sql STABLE
AS $func$
  SELECT NULLIF(current_setting('app.actor_role', true), '')
$func$;

CREATE OR REPLACE FUNCTION public.fresh_is_pengelola()
RETURNS boolean
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $func$
DECLARE
  prev text;
  allowed boolean;
BEGIN
  IF public.fresh_is_bypass() THEN
    RETURN true;
  END IF;
  IF public.fresh_actor_role() IN ('OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_SAFARI_RAMADAN') THEN
    RETURN true;
  END IF;
  prev := current_setting('row_security', true);
  PERFORM set_config('row_security', 'off', true);
  SELECT EXISTS (
    SELECT 1 FROM public."Akun" a
    WHERE a.email = public.fresh_actor_email()
      AND a."jenisAkun" IN ('OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_SAFARI_RAMADAN')
  ) INTO allowed;
  PERFORM set_config('row_security', prev, true);
  RETURN allowed;
END
$func$;

CREATE OR REPLACE FUNCTION public.fresh_own_panitia_id()
RETURNS text
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $func$
DECLARE
  prev text;
  own_id text;
BEGIN
  IF public.fresh_is_bypass() THEN
    RETURN NULL;
  END IF;
  prev := current_setting('row_security', true);
  PERFORM set_config('row_security', 'off', true);
  SELECT a."panitiaSafariDaerahId" INTO own_id
  FROM public."Akun" a
  WHERE a.email = public.fresh_actor_email();
  PERFORM set_config('row_security', prev, true);
  RETURN own_id;
END
$func$;

ALTER TABLE "ModulSistem" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ModulSistem" FORCE ROW LEVEL SECURITY;
ALTER TABLE "PanitiaSafariDaerah" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PanitiaSafariDaerah" FORCE ROW LEVEL SECURITY;
ALTER TABLE "DelegasiSafariRamadan" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "DelegasiSafariRamadan" FORCE ROW LEVEL SECURITY;
ALTER TABLE "Akun" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Akun" FORCE ROW LEVEL SECURITY;
ALTER TABLE "AuditLog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AuditLog" FORCE ROW LEVEL SECURITY;
ALTER TABLE "JurnalHarianSafariRamadan" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "JurnalHarianSafariRamadan" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariI" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariI" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariII" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariII" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariIII" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariIII" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariIV" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariIV" FORCE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariV" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LaporanSafariV" FORCE ROW LEVEL SECURITY;

-- PanitiaSafariDaerah: pengelola semua; selain itu hanya panitia sendiri.
DROP POLICY IF EXISTS "panitia_self_or_pengelola" ON "PanitiaSafariDaerah";
CREATE POLICY "panitia_self_or_pengelola" ON "PanitiaSafariDaerah"
  FOR ALL
  USING (public.fresh_is_pengelola() OR id = public.fresh_own_panitia_id())
  WITH CHECK (public.fresh_is_pengelola() OR id = public.fresh_own_panitia_id());

-- Akun: baca milik sendiri/pengelola; tulis hanya pengelola.
DROP POLICY IF EXISTS "akun_read_own_or_pengelola" ON "Akun";
CREATE POLICY "akun_read_own_or_pengelola" ON "Akun"
  FOR SELECT
  USING (public.fresh_is_pengelola() OR email = public.fresh_actor_email());
DROP POLICY IF EXISTS "akun_write_pengelola" ON "Akun";
CREATE POLICY "akun_write_pengelola" ON "Akun"
  FOR INSERT
  WITH CHECK (public.fresh_is_pengelola());
DROP POLICY IF EXISTS "akun_update_pengelola" ON "Akun";
CREATE POLICY "akun_update_pengelola" ON "Akun"
  FOR UPDATE
  USING (public.fresh_is_pengelola())
  WITH CHECK (public.fresh_is_pengelola());
DROP POLICY IF EXISTS "akun_delete_pengelola" ON "Akun";
CREATE POLICY "akun_delete_pengelola" ON "Akun"
  FOR DELETE
  USING (public.fresh_is_pengelola());

-- Delegasi + Laporan I–V: pengelola semua; selain itu hanya panitia sendiri.
DROP POLICY IF EXISTS "delegasi_self_or_pengelola" ON "DelegasiSafariRamadan";
CREATE POLICY "delegasi_self_or_pengelola" ON "DelegasiSafariRamadan"
  FOR ALL
  USING (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id())
  WITH CHECK (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id());

DROP POLICY IF EXISTS "lap1_self_or_pengelola" ON "LaporanSafariI";
CREATE POLICY "lap1_self_or_pengelola" ON "LaporanSafariI"
  FOR ALL
  USING (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id())
  WITH CHECK (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id());

DROP POLICY IF EXISTS "lap2_self_or_pengelola" ON "LaporanSafariII";
CREATE POLICY "lap2_self_or_pengelola" ON "LaporanSafariII"
  FOR ALL
  USING (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id())
  WITH CHECK (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id());

DROP POLICY IF EXISTS "lap3_self_or_pengelola" ON "LaporanSafariIII";
CREATE POLICY "lap3_self_or_pengelola" ON "LaporanSafariIII"
  FOR ALL
  USING (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id())
  WITH CHECK (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id());

DROP POLICY IF EXISTS "lap4_self_or_pengelola" ON "LaporanSafariIV";
CREATE POLICY "lap4_self_or_pengelola" ON "LaporanSafariIV"
  FOR ALL
  USING (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id())
  WITH CHECK (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id());

DROP POLICY IF EXISTS "lap5_self_or_pengelola" ON "LaporanSafariV";
CREATE POLICY "lap5_self_or_pengelola" ON "LaporanSafariV"
  FOR ALL
  USING (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id())
  WITH CHECK (public.fresh_is_pengelola() OR "panitiaSafariDaerahId" = public.fresh_own_panitia_id());

-- Jurnal: pengelola, atau delegasinya milik panitia sendiri.
DROP POLICY IF EXISTS "jurnal_self_or_pengelola" ON "JurnalHarianSafariRamadan";
CREATE POLICY "jurnal_self_or_pengelola" ON "JurnalHarianSafariRamadan"
  FOR ALL
  USING (
    public.fresh_is_pengelola()
    OR EXISTS (
      SELECT 1 FROM public."DelegasiSafariRamadan" d
      WHERE d.id = "delegasiId"
        AND d."panitiaSafariDaerahId" = public.fresh_own_panitia_id()
    )
  )
  WITH CHECK (
    public.fresh_is_pengelola()
    OR EXISTS (
      SELECT 1 FROM public."DelegasiSafariRamadan" d
      WHERE d.id = "delegasiId"
        AND d."panitiaSafariDaerahId" = public.fresh_own_panitia_id()
    )
  );

-- AuditLog: tulis oleh aktor teridentifikasi (atau bypass); baca hanya pengelola.
DROP POLICY IF EXISTS "audit_insert_actor" ON "AuditLog";
CREATE POLICY "audit_insert_actor" ON "AuditLog"
  FOR INSERT
  WITH CHECK (public.fresh_is_bypass() OR public.fresh_actor_email() IS NOT NULL);
DROP POLICY IF EXISTS "audit_read_pengelola" ON "AuditLog";
CREATE POLICY "audit_read_pengelola" ON "AuditLog"
  FOR SELECT
  USING (public.fresh_is_pengelola());

-- ModulSistem: katalog terbaca semua aktor app; tulis hanya pengelola.
DROP POLICY IF EXISTS "modul_read_actor" ON "ModulSistem";
CREATE POLICY "modul_read_actor" ON "ModulSistem"
  FOR SELECT
  USING (public.fresh_is_bypass() OR public.fresh_actor_email() IS NOT NULL);
DROP POLICY IF EXISTS "modul_write_pengelola" ON "ModulSistem";
CREATE POLICY "modul_write_pengelola" ON "ModulSistem"
  FOR ALL
  USING (public.fresh_is_pengelola())
  WITH CHECK (public.fresh_is_pengelola());
