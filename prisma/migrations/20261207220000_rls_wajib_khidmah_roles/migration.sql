-- RLS policies for Wajib Khidmah roles (GURU_BANTU, LEMBAGA_EKSTERNAL, PW, PC)
-- These roles access Penugasan/LaporanMingguan via foreign keys, not createdById.

DO $$
BEGIN
  -- Penugasan policies
  EXECUTE 'DROP POLICY IF EXISTS Penugasan_guru_bantu_select ON "Penugasan"';
  EXECUTE 'CREATE POLICY Penugasan_guru_bantu_select ON "Penugasan" FOR SELECT USING (
    current_setting(''app.scope'', true) = ''SELF''
    AND EXISTS (
      SELECT 1 FROM "GuruBantuProfile" gbp
      WHERE gbp.id = "Penugasan"."guruBantuId"
      AND gbp."userId" = current_setting(''app.user_id'', true)
    )
  )';

  EXECUTE 'DROP POLICY IF EXISTS Penugasan_lembaga_select ON "Penugasan"';
  EXECUTE 'CREATE POLICY Penugasan_lembaga_select ON "Penugasan" FOR SELECT USING (
    current_setting(''app.scope'', true) = ''SELF''
    AND EXISTS (
      SELECT 1 FROM "Lembaga" l
      WHERE l.id = "Penugasan"."lembagaId"
      AND l."userId" = current_setting(''app.user_id'', true)
    )
  )';

  EXECUTE 'DROP POLICY IF EXISTS Penugasan_pw_pc_select ON "Penugasan"';
  EXECUTE 'CREATE POLICY Penugasan_pw_pc_select ON "Penugasan" FOR SELECT USING (
    current_setting(''app.scope'', true) = ''UNIT''
    AND "Penugasan"."mandatPengawasId" = current_setting(''app.user_id'', true)
  )';

  -- LaporanMingguan policies
  EXECUTE 'DROP POLICY IF EXISTS LaporanMingguan_guru_bantu_select ON "LaporanMingguan"';
  EXECUTE 'CREATE POLICY LaporanMingguan_guru_bantu_select ON "LaporanMingguan" FOR SELECT USING (
    current_setting(''app.scope'', true) = ''SELF''
    AND EXISTS (
      SELECT 1 FROM "Penugasan" p
      JOIN "GuruBantuProfile" gbp ON gbp.id = p."guruBantuId"
      WHERE p.id = "LaporanMingguan"."penugasanId"
      AND gbp."userId" = current_setting(''app.user_id'', true)
    )
  )';

  EXECUTE 'DROP POLICY IF EXISTS LaporanMingguan_lembaga_select ON "LaporanMingguan"';
  EXECUTE 'CREATE POLICY LaporanMingguan_lembaga_select ON "LaporanMingguan" FOR SELECT USING (
    current_setting(''app.scope'', true) = ''SELF''
    AND EXISTS (
      SELECT 1 FROM "Penugasan" p
      JOIN "Lembaga" l ON l.id = p."lembagaId"
      WHERE p.id = "LaporanMingguan"."penugasanId"
      AND l."userId" = current_setting(''app.user_id'', true)
    )
  )';

  EXECUTE 'DROP POLICY IF EXISTS LaporanMingguan_pw_pc_select ON "LaporanMingguan"';
  EXECUTE 'CREATE POLICY LaporanMingguan_pw_pc_select ON "LaporanMingguan" FOR SELECT USING (
    current_setting(''app.scope'', true) = ''UNIT''
    AND EXISTS (
      SELECT 1 FROM "Penugasan" p
      WHERE p.id = "LaporanMingguan"."penugasanId"
      AND p."mandatPengawasId" = current_setting(''app.user_id'', true)
    )
  )';

  -- INSERT/UPDATE for GURU_BANTU & LEMBAGA_EKSTERNAL (they create their own laporan)
  EXECUTE 'DROP POLICY IF EXISTS LaporanMingguan_guru_bantu_insert ON "LaporanMingguan"';
  EXECUTE 'CREATE POLICY LaporanMingguan_guru_bantu_insert ON "LaporanMingguan" FOR INSERT WITH CHECK (
    current_setting(''app.scope'', true) = ''SELF''
    AND EXISTS (
      SELECT 1 FROM "Penugasan" p
      JOIN "GuruBantuProfile" gbp ON gbp.id = p."guruBantuId"
      WHERE p.id = "LaporanMingguan"."penugasanId"
      AND gbp."userId" = current_setting(''app.user_id'', true)
      AND p."status" = ''DIAKTIFKAN''
      AND p."deletedAt" IS NULL
    )
  )';

  EXECUTE 'DROP POLICY IF EXISTS LaporanMingguan_lembaga_insert ON "LaporanMingguan"';
  EXECUTE 'CREATE POLICY LaporanMingguan_lembaga_insert ON "LaporanMingguan" FOR INSERT WITH CHECK (
    current_setting(''app.scope'', true) = ''SELF''
    AND EXISTS (
      SELECT 1 FROM "Penugasan" p
      JOIN "Lembaga" l ON l.id = p."lembagaId"
      WHERE p.id = "LaporanMingguan"."penugasanId"
      AND l."userId" = current_setting(''app.user_id'', true)
      AND p."status" = ''DIAKTIFKAN''
      AND p."deletedAt" IS NULL
    )
  )';

  EXECUTE 'DROP POLICY IF EXISTS LaporanMingguan_guru_bantu_update ON "LaporanMingguan"';
  EXECUTE 'CREATE POLICY LaporanMingguan_guru_bantu_update ON "LaporanMingguan" FOR UPDATE USING (
    current_setting(''app.scope'', true) = ''SELF''
    AND "LaporanMingguan"."pelaporId" = current_setting(''app.user_id'', true)
    AND "LaporanMingguan"."rolePelapor" = ''GURU_BANTU''
  ) WITH CHECK (
    current_setting(''app.scope'', true) = ''SELF''
    AND "LaporanMingguan"."pelaporId" = current_setting(''app.user_id'', true)
    AND "LaporanMingguan"."rolePelapor" = ''GURU_BANTU''
  )';

  EXECUTE 'DROP POLICY IF EXISTS LaporanMingguan_lembaga_update ON "LaporanMingguan"';
  EXECUTE 'CREATE POLICY LaporanMingguan_lembaga_update ON "LaporanMingguan" FOR UPDATE USING (
    current_setting(''app.scope'', true) = ''SELF''
    AND "LaporanMingguan"."pelaporId" = current_setting(''app.user_id'', true)
    AND "LaporanMingguan"."rolePelapor" = ''LEMBAGA_EKSTERNAL''
  ) WITH CHECK (
    current_setting(''app.scope'', true) = ''SELF''
    AND "LaporanMingguan"."pelaporId" = current_setting(''app.user_id'', true)
    AND "LaporanMingguan"."rolePelapor" = ''LEMBAGA_EKSTERNAL''
  )';

END $$;
