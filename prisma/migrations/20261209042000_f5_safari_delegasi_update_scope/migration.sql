-- Delegates need to read their own DelegasiSafari row (jurnal ownership), but
-- updating it stays limited to PUSAT or the owning unit. No delegate-facing
-- update path exists; this keeps the RLS privilege surface minimal.
DROP POLICY IF EXISTS "DelegasiSafari_tenant_update" ON "DelegasiSafari";
CREATE POLICY "DelegasiSafari_tenant_update" ON "DelegasiSafari" FOR UPDATE
  USING (
    current_setting('app.scope', true) = 'PUSAT'
    OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
  )
  WITH CHECK (
    current_setting('app.scope', true) = 'PUSAT'
    OR ("unitId" IS NOT NULL AND "unitId" = current_setting('app.unit_id', true))
  );
