-- ADR-019 (Owner, 17 Des 2026): selaraskan hak akses Jurnal & Laporan Safari
-- dengan rancangan Owner. Migrasi ADITIF: tidak ada tabel/kolom yang di-drop,
-- tidak ada perubahan tipe data, tidak ada perubahan skema Prisma.
--
-- Keputusan Owner (menggantikan keputusan lama yang bertabrakan):
--   * Jurnal  - baca: delegasi (miliknya), panitia (miliknya), PW/PC dalam cakupan.
--               tulis: delegasi (miliknya, terkunci setelah kirim) + pengelola (CRU).
--               hapus: HANYA OWNER.
--   * Laporan - baca: delegasi (laporan panitianya), panitia (miliknya), PW/PC dalam cakupan.
--               tulis: panitia (DRAFT; terkunci setelah kirim) + pengelola (CRU, termasuk
--                       memperbaiki baris DIKIRIM dengan audit before/after).
--               hapus: HANYA OWNER (alasan >= 10 karakter + snapshot audit).
--
-- Yang berubah di sini:
--   1. fungsi public.safari_is_owner() (OWNER saja).
--   2. policy DELETE jurnal + laporan memakai fungsi itu (OWNER saja).
--   3. policy UPDATE laporan: pengelola boleh mengubah baris DIKIRIM, panitia tetap DRAFT.
--   4. trigger safari_laporan_no_update_sent: pengelola dikecualikan, status tidak boleh
--      kembali ke DRAFT, panitiaId dan periode tetap terkunci, soft delete hanya OWNER.
--   5. policy SELECT laporan: delegasi boleh membaca laporan panitianya.
--
-- ROLLBACK: jalankan blok SQL pada bagian "ROLLBACK" di akhir file ini (disesuaikan
-- dengan policies migrasi 20261216130000 / 20261216160000).

-- 1. Fungsi OWNER (hapus keras hanya OWNER).
CREATE OR REPLACE FUNCTION public.safari_is_owner()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public."User" u
        WHERE u.id = current_setting('app.user_id', true)
          AND u.role::text = 'OWNER'
    )
$$;

-- 2. Delegasi boleh membaca laporan panitianya (dibaca lewat policy SELECT laporan).
--    SECURITY DEFINER mengikuti pola safari_jurnal_can_read: tidak bergantung
--    visibilitas RLS DelegasiSafari milik pemanggil.
CREATE OR REPLACE FUNCTION public.safari_laporan_delegasi_dapat_baca(p_panitia_id text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public."DelegasiSafari" d
        WHERE d."panitiaSafariDaerahId" = p_panitia_id
          AND d."userId" = current_setting('app.user_id', true)
          AND d."deletedAt" IS NULL
    )
$$;

-- 3. Trigger pengaman laporan: pengelola boleh memperbaiki baris DIKIRIM; panitia
--    tetap terkunci di DRAFT; panitiaId dan periode tidak boleh berubah; status
--    terkirim tidak boleh kembali ke DRAFT.
CREATE OR REPLACE FUNCTION public.safari_laporan_no_update_sent()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
BEGIN
  IF NEW."panitiaSafariDaerahId" IS DISTINCT FROM OLD."panitiaSafariDaerahId" THEN
    RAISE EXCEPTION 'Panitia pemilik laporan tidak dapat diubah';
  END IF;
  IF NEW.periode IS DISTINCT FROM OLD.periode THEN
    RAISE EXCEPTION 'Periode laporan tidak dapat diubah';
  END IF;
  IF OLD.status = 'DIKIRIM' AND NOT public.panitia_is_manager() THEN
    RAISE EXCEPTION 'Laporan yang sudah DIKIRIM tidak dapat diubah';
  END IF;
  IF OLD.status = 'DIKIRIM' AND NEW.status = 'DRAFT' THEN
    RAISE EXCEPTION 'Status laporan terkirim tidak dapat kembali ke DRAFT';
  END IF;
  -- Hapus laporan (soft delete lewat UPDATE) tetap HANYA OWNER, sama seperti
  -- policy DELETE. Tanpa ini pengelola bisa menyembunyikan laporan terkirim
  -- hanya dengan mengubah deletedAt.
  IF NEW."deletedAt" IS DISTINCT FROM OLD."deletedAt" AND NOT public.safari_is_owner() THEN
    RAISE EXCEPTION 'Laporan tidak dapat dihapus kecuali oleh OWNER';
  END IF;
  RETURN NEW;
END;
$$;

-- Laporan I
DROP POLICY IF EXISTS "LaporanSafariI_tenant_select" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_insert" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_update" ON "LaporanSafariI";
DROP POLICY IF EXISTS "LaporanSafariI_tenant_delete" ON "LaporanSafariI";

CREATE POLICY "LaporanSafariI_tenant_select" ON "LaporanSafariI" FOR SELECT USING (
    public.panitia_is_manager()
    OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())
    OR public.panitia_can_read("unitId")
    OR public.safari_laporan_delegasi_dapat_baca("panitiaSafariDaerahId")
);

CREATE POLICY "LaporanSafariI_tenant_insert" ON "LaporanSafariI" FOR INSERT WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Pengelola (OWNER/ADMIN_SEKRETARIAT/ADMIN_BIDANG_SAFARI) boleh mengubah baris DIKIRIM;
-- panitia hanya boleh mengubah baris DRAFT miliknya (USING membatasi baris lama).
CREATE POLICY "LaporanSafariI_tenant_update" ON "LaporanSafariI" FOR UPDATE
USING (
    public.panitia_is_manager()
    OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')
)
WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Hapus keras hanya OWNER (alasan + snapshot audit ditegakkan di layer aplikasi).
CREATE POLICY "LaporanSafariI_tenant_delete" ON "LaporanSafariI" FOR DELETE USING (public.safari_is_owner());

-- Laporan II
DROP POLICY IF EXISTS "LaporanSafariII_tenant_select" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_insert" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_update" ON "LaporanSafariII";
DROP POLICY IF EXISTS "LaporanSafariII_tenant_delete" ON "LaporanSafariII";

CREATE POLICY "LaporanSafariII_tenant_select" ON "LaporanSafariII" FOR SELECT USING (
    public.panitia_is_manager()
    OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())
    OR public.panitia_can_read("unitId")
    OR public.safari_laporan_delegasi_dapat_baca("panitiaSafariDaerahId")
);

CREATE POLICY "LaporanSafariII_tenant_insert" ON "LaporanSafariII" FOR INSERT WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Pengelola (OWNER/ADMIN_SEKRETARIAT/ADMIN_BIDANG_SAFARI) boleh mengubah baris DIKIRIM;
-- panitia hanya boleh mengubah baris DRAFT miliknya (USING membatasi baris lama).
CREATE POLICY "LaporanSafariII_tenant_update" ON "LaporanSafariII" FOR UPDATE
USING (
    public.panitia_is_manager()
    OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')
)
WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Hapus keras hanya OWNER (alasan + snapshot audit ditegakkan di layer aplikasi).
CREATE POLICY "LaporanSafariII_tenant_delete" ON "LaporanSafariII" FOR DELETE USING (public.safari_is_owner());

-- Laporan III
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_select" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_insert" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_update" ON "LaporanSafariIII";
DROP POLICY IF EXISTS "LaporanSafariIII_tenant_delete" ON "LaporanSafariIII";

CREATE POLICY "LaporanSafariIII_tenant_select" ON "LaporanSafariIII" FOR SELECT USING (
    public.panitia_is_manager()
    OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())
    OR public.panitia_can_read("unitId")
    OR public.safari_laporan_delegasi_dapat_baca("panitiaSafariDaerahId")
);

CREATE POLICY "LaporanSafariIII_tenant_insert" ON "LaporanSafariIII" FOR INSERT WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Pengelola (OWNER/ADMIN_SEKRETARIAT/ADMIN_BIDANG_SAFARI) boleh mengubah baris DIKIRIM;
-- panitia hanya boleh mengubah baris DRAFT miliknya (USING membatasi baris lama).
CREATE POLICY "LaporanSafariIII_tenant_update" ON "LaporanSafariIII" FOR UPDATE
USING (
    public.panitia_is_manager()
    OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')
)
WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Hapus keras hanya OWNER (alasan + snapshot audit ditegakkan di layer aplikasi).
CREATE POLICY "LaporanSafariIII_tenant_delete" ON "LaporanSafariIII" FOR DELETE USING (public.safari_is_owner());

-- Laporan IV
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_select" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_insert" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_update" ON "LaporanSafariIV";
DROP POLICY IF EXISTS "LaporanSafariIV_tenant_delete" ON "LaporanSafariIV";

CREATE POLICY "LaporanSafariIV_tenant_select" ON "LaporanSafariIV" FOR SELECT USING (
    public.panitia_is_manager()
    OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())
    OR public.panitia_can_read("unitId")
    OR public.safari_laporan_delegasi_dapat_baca("panitiaSafariDaerahId")
);

CREATE POLICY "LaporanSafariIV_tenant_insert" ON "LaporanSafariIV" FOR INSERT WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Pengelola (OWNER/ADMIN_SEKRETARIAT/ADMIN_BIDANG_SAFARI) boleh mengubah baris DIKIRIM;
-- panitia hanya boleh mengubah baris DRAFT miliknya (USING membatasi baris lama).
CREATE POLICY "LaporanSafariIV_tenant_update" ON "LaporanSafariIV" FOR UPDATE
USING (
    public.panitia_is_manager()
    OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')
)
WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Hapus keras hanya OWNER (alasan + snapshot audit ditegakkan di layer aplikasi).
CREATE POLICY "LaporanSafariIV_tenant_delete" ON "LaporanSafariIV" FOR DELETE USING (public.safari_is_owner());

-- Laporan V
DROP POLICY IF EXISTS "LaporanSafariV_tenant_select" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_insert" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_update" ON "LaporanSafariV";
DROP POLICY IF EXISTS "LaporanSafariV_tenant_delete" ON "LaporanSafariV";

CREATE POLICY "LaporanSafariV_tenant_select" ON "LaporanSafariV" FOR SELECT USING (
    public.panitia_is_manager()
    OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids())
    OR public.panitia_can_read("unitId")
    OR public.safari_laporan_delegasi_dapat_baca("panitiaSafariDaerahId")
);

CREATE POLICY "LaporanSafariV_tenant_insert" ON "LaporanSafariV" FOR INSERT WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Pengelola (OWNER/ADMIN_SEKRETARIAT/ADMIN_BIDANG_SAFARI) boleh mengubah baris DIKIRIM;
-- panitia hanya boleh mengubah baris DRAFT miliknya (USING membatasi baris lama).
CREATE POLICY "LaporanSafariV_tenant_update" ON "LaporanSafariV" FOR UPDATE
USING (
    public.panitia_is_manager()
    OR ("panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()) AND status = 'DRAFT')
)
WITH CHECK (
    "unitId" = public.safari_panitia_unit("panitiaSafariDaerahId")
    AND status IN ('DRAFT', 'DIKIRIM')
    AND (public.panitia_is_manager() OR "panitiaSafariDaerahId" IN (SELECT public.safari_user_panitia_ids()))
);

-- Hapus keras hanya OWNER (alasan + snapshot audit ditegakkan di layer aplikasi).
CREATE POLICY "LaporanSafariV_tenant_delete" ON "LaporanSafariV" FOR DELETE USING (public.safari_is_owner());

-- Jurnal: hapus keras hanya OWNER (sebelumnya OWNER/ADMIN_SEKRETARIAT).
DROP POLICY IF EXISTS "JurnalHarianSafari_tenant_delete" ON "JurnalHarianSafari";
CREATE POLICY "JurnalHarianSafari_tenant_delete" ON "JurnalHarianSafari" FOR DELETE USING (public.safari_is_owner());

-- ROLLBACK (Owner, 17 Des 2026): untuk mengembalikan aturan lama, jalankan:
--   DROP FUNCTION public.safari_is_owner();
--   DROP FUNCTION public.safari_laporan_delegasi_dapat_baca(text);
--   CREATE OR REPLACE FUNCTION public.safari_laporan_no_update_sent() ... (versi lama:
--     hanya menolak UPDATE bila OLD.status = 'DIKIRIM');
--   policy UPDATE LaporanSafariI-V: USING (status = 'DRAFT' AND (panitia_is_manager()
--     OR panitia milik pemanggil)), WITH CHECK (unitId = safari_panitia_unit(...)),
--     policy DELETE LaporanSafariI-V: USING ((status = 'DRAFT' AND panitia_is_manager())
--     OR (status = 'DIKIRIM' AND safari_is_owner_sekretariat()));
--   policy DELETE jurnal: USING (public.safari_is_owner_sekretariat());
--   policy SELECT LaporanSafariI-V: tanpa klausa delegasi (tanpa
--     safari_laporan_delegasi_dapat_baca).
--   Salinan persis policy lama ada di prisma/migrations/20261216130000_adr019_pr6b2_drop_lama_status_final/migration.sql.
