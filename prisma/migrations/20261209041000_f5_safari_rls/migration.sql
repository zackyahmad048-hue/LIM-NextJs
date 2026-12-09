-- RLS for Safari Ramadan tables.
-- unitId-keyed tables follow the existing tenant policy pattern (PUSAT or own unit).
-- Child tables have no unitId: they inherit visibility from their DelegasiSafari row,
-- which already carries the tenant key (RLS applies to the EXISTS subquery too).
-- DelegasiSafari gains a SELF clause so a delegate can read/update their own row
-- (delegasi accounts are PERSONAL, so unitId alone can never match).
-- Mediator/Basecamp are regional reference data (no unit key): any authenticated
-- tenant scope may read/write; PUBLIC sees nothing. Region filtering stays in the
-- application layer (applyWilayahScope).

DO $$
DECLARE
  t text;
  unit_tables text[] := ARRAY['TitikMukim','TitikDakwah','Laporan5'];
  delegasi_tables text[] := ARRAY['JurnalHarianSafari','ApprovalJurnal','LaporanSidak','DelegasiMediator','DelegasiBasecamp'];
  akses_tables text[] := ARRAY['Mediator','Basecamp'];
BEGIN
  -- DelegasiSafari: add SELF access for the delegate's own row.
  DROP POLICY IF EXISTS "DelegasiSafari_tenant_select" ON "DelegasiSafari";
  DROP POLICY IF EXISTS "DelegasiSafari_tenant_update" ON "DelegasiSafari";
  EXECUTE $p$CREATE POLICY "DelegasiSafari_tenant_select" ON "DelegasiSafari" FOR SELECT USING (
    current_setting('app.scope', true) = 'PUSAT'
    OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
    OR (current_setting('app.scope', true) = 'SELF' AND "userId" = current_setting('app.user_id', true))
  )$p$;
  EXECUTE $p$CREATE POLICY "DelegasiSafari_tenant_update" ON "DelegasiSafari" FOR UPDATE USING (
    current_setting('app.scope', true) = 'PUSAT'
    OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
    OR (current_setting('app.scope', true) = 'SELF' AND "userId" = current_setting('app.user_id', true))
  ) WITH CHECK (
    current_setting('app.scope', true) = 'PUSAT'
    OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
    OR (current_setting('app.scope', true) = 'SELF' AND "userId" = current_setting('app.user_id', true))
  )$p$;

  FOREACH t IN ARRAY unit_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_select', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_insert', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_update', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_delete', t);

    EXECUTE format($p$CREATE POLICY %I ON %I FOR SELECT USING (current_setting('app.scope', true) = 'PUSAT' OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true)))$p$, t||'_tenant_select', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR INSERT WITH CHECK (current_setting('app.scope', true) = 'PUSAT' OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true)))$p$, t||'_tenant_insert', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR UPDATE USING (current_setting('app.scope', true) = 'PUSAT' OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))) WITH CHECK (current_setting('app.scope', true) = 'PUSAT' OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true)))$p$, t||'_tenant_update', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR DELETE USING (current_setting('app.scope', true) = 'PUSAT' OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true)))$p$, t||'_tenant_delete', t);
  END LOOP;

  FOREACH t IN ARRAY delegasi_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_select', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_insert', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_update', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_delete', t);

    EXECUTE format($p$CREATE POLICY %I ON %I FOR SELECT USING (EXISTS (SELECT 1 FROM "DelegasiSafari" d WHERE d.id = "delegasiId"))$p$, t||'_tenant_select', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR INSERT WITH CHECK (EXISTS (SELECT 1 FROM "DelegasiSafari" d WHERE d.id = "delegasiId"))$p$, t||'_tenant_insert', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR UPDATE USING (EXISTS (SELECT 1 FROM "DelegasiSafari" d WHERE d.id = "delegasiId")) WITH CHECK (EXISTS (SELECT 1 FROM "DelegasiSafari" d WHERE d.id = "delegasiId"))$p$, t||'_tenant_update', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR DELETE USING (EXISTS (SELECT 1 FROM "DelegasiSafari" d WHERE d.id = "delegasiId"))$p$, t||'_tenant_delete', t);
  END LOOP;

  FOREACH t IN ARRAY akses_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_select', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_insert', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_update', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_delete', t);

    EXECUTE format($p$CREATE POLICY %I ON %I FOR SELECT USING (current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))$p$, t||'_tenant_select', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR INSERT WITH CHECK (current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))$p$, t||'_tenant_insert', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR UPDATE USING (current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF')) WITH CHECK (current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))$p$, t||'_tenant_update', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR DELETE USING (current_setting('app.scope', true) IN ('PUSAT', 'UNIT', 'SELF'))$p$, t||'_tenant_delete', t);
  END LOOP;
END $$;
