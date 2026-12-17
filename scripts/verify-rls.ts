// Verifies RLS on the DB behind DATABASE_URL (must be the runtime role, e.g. lim_app).
// Checks: role is not bypassing RLS, every tenant table has FORCE RLS + 4 tenant policies,
// and row visibility/insert/delete behave per policy. All fixture rows are rolled back.
// Usage: bun scripts/verify-rls.ts
import { PrismaClient, Prisma } from '@/generated/client'

const TENANT_TABLES = [
  'DaerahBinaan', 'DelegasiSafari', 'EvaluasiInduk', 'EvaluasiKasus', 'KontenDakwah',
  'LaporanMingguan', 'Lembaga', 'Letter', 'Penugasan', 'PenugasanPesantren',
  'PermohonanGuruBantu', 'SekolahMitra',
  'TitikMukim', 'TitikDakwah', 'JurnalHarianSafari',
  'LaporanSidak', 'DelegasiMediator', 'DelegasiBasecamp', 'Mediator', 'Basecamp',
  'LaporanSafariI', 'LaporanSafariII', 'LaporanSafariIII', 'LaporanSafariIV', 'LaporanSafariV', 'UserPanitia',
]

const failures: string[] = []
function check(label: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected)
  console.log(`${ok ? '✅' : '❌'} ${label}${ok ? '' : ` — expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`}`)
  if (!ok) failures.push(label)
}

function isRlsDenial(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.meta?.code === '42501'
}

const prisma = new PrismaClient({ datasourceUrl: process.env.DATABASE_URL })

const ROLLBACK = new Error('rls-fixture-rollback')
const U1 = 'rls_verify_unit_1'
const U2 = 'rls_verify_unit_2'
const USER_A = 'rls_verify_user_a'
const USER_B = 'rls_verify_user_b'
const USER_C = 'rls_verify_user_c'
const L1 = 'rls_verify_lembaga_self'   // unitId null, createdBy A -> SELF only
const L2 = 'rls_verify_lembaga_unit1'  // unitId U1, createdBy B
const L3 = 'rls_verify_lembaga_unit2'  // unitId U2, createdBy B
const LT1 = 'rls_verify_letter_public'
const LT2 = 'rls_verify_letter_deleted'
const LT3 = 'rls_verify_letter_noslug'
const TM1 = 'rls_verify_titik_mukim_1'  // unitId U1
const TM2 = 'rls_verify_titik_mukim_2'  // unitId U2
const TD1 = 'rls_verify_titik_dakwah_1' // unitId U1
const TD2 = 'rls_verify_titik_dakwah_2' // unitId U2
const DG1 = 'rls_verify_delegasi_a'     // unitId U1, userId USER_A
const JR1 = 'rls_verify_jurnal_a'       // delegasi DG1 (user USER_A)
const JR2 = 'rls_verify_jurnal_b'       // delegasi DG2 (panitia PAN1, user USER_B)
const ABS = 'rls_verify_abs_user'       // role ADMIN_BIDANG_SAFARI (pengelola, bukan owner-sekretariat)
// Panitia (ADR-018 PR-4): hierarki unit uji P0(PP) -> P1(PW) -> P2/P3(PC)
const P0 = 'rls_verify_panitia_pp'
const P1 = 'rls_verify_panitia_pw'
const P2 = 'rls_verify_panitia_pc1'
const P3 = 'rls_verify_panitia_pc2'
const MGR = 'rls_verify_mgr_owner'       // role OWNER (pengelola panitia)
const CONTENTU = 'rls_verify_content'   // role CONTENT_MANAGER (scope PUSAT, bukan pengelola)
const PWU = 'rls_verify_pw_user'         // pengurus PW (akun organisasi -> P1)
const PC1U = 'rls_verify_pc1_user'       // pengurus PC1 (akun organisasi -> P2)
const PC2U = 'rls_verify_pc2_user'       // pengurus PC2 (akun organisasi -> P3)
const PANU = 'rls_verify_panitia_acct'   // akun panitia (tanpa akun organisasi)
const PAN1 = 'rls_verify_panitia_1'      // unitId P2
const PAN2 = 'rls_verify_panitia_2'      // unitId P3
const LAP1 = 'rls_verify_laporan1'       // LaporanSafariI, unitId P2
const LAP2 = 'rls_verify_laporan2'       // LaporanSafariI, unitId P3
const UP1 = 'rls_verify_userpanitia'     // UserPanitia: PANU -> PAN1
const PANU2 = 'rls_verify_panitia_acct2' // akun panitia ke-2 (UserPanitia -> PAN2)
const UP2 = 'rls_verify_userpanitia2'    // UserPanitia: PANU2 -> PAN2
const DG2 = 'rls_verify_delegasi_pan1'   // DelegasiSafari panitia PAN1, user USER_B
const DG3 = 'rls_verify_delegasi_pan2'   // DelegasiSafari panitia PAN2, user USER_C (satu user satu delegasi aktif)
const BC1 = 'rls_verify_basecamp_pan1'   // Basecamp ber-panitia PAN1 (unit P2)
const BC2 = 'rls_verify_basecamp_legacy' // Basecamp legacy (panitia NULL)
const TM3 = 'rls_verify_titik_mukim_3'  // unitId P2
const TM4 = 'rls_verify_titik_mukim_4'  // unitId P3
const TD3 = 'rls_verify_titik_dakwah_3' // unitId P2
const TD4 = 'rls_verify_titik_dakwah_4' // unitId P3
const MED1 = 'rls_verify_mediator_1'
const LS1 = 'rls_verify_sidak_1'        // delegasi DG2 (panitia PAN1, unit P2)
const LS2 = 'rls_verify_sidak_2'        // delegasi DG3 (panitia PAN2, unit P3)
const LM1 = 'rls_verify_link_mediator_1' // DG2 <-> MED1
const LB1 = 'rls_verify_link_basecamp_1' // DG2 <-> BC1
const FIXTURE_PREFIX = 'rls_verify_'

type Tx = Prisma.TransactionClient

async function setScope(tx: Tx, scope: string | null, unitId: string | null = null, userId: string | null = null) {
  await tx.$executeRaw`SELECT set_config('app.scope', ${scope}, true)`
  await tx.$executeRaw`SELECT set_config('app.unit_id', ${unitId}, true)`
  await tx.$executeRaw`SELECT set_config('app.user_id', ${userId}, true)`
}

async function visibleTitikMukim(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "TitikMukim" WHERE id IN (${TM1}, ${TM2}, ${TM3}, ${TM4}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function visibleTitikDakwah(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "TitikDakwah" WHERE id IN (${TD1}, ${TD2}, ${TD3}, ${TD4}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function visibleMediator(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "Mediator" WHERE id = ${MED1}`
  return rows.map((r) => r.id)
}

async function visibleSidak(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "LaporanSidak" WHERE id IN (${LS1}, ${LS2}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function visibleDelegasiMediator(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "DelegasiMediator" WHERE id = ${LM1}`
  return rows.map((r) => r.id)
}

async function visibleDelegasiBasecamp(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "DelegasiBasecamp" WHERE id = ${LB1}`
  return rows.map((r) => r.id)
}

async function visiblePanitia(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "PanitiaSafariDaerah" WHERE id IN (${PAN1}, ${PAN2}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function visibleLaporan1(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "LaporanSafariI" WHERE id IN (${LAP1}, ${LAP2}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function visibleUserPanitia(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "UserPanitia" WHERE id = ${UP1}`
  return rows.map((r) => r.id)
}

async function visibleBasecamp(tx: Tx, userId: string, scope: string = 'UNIT') {
  await setScope(tx, scope, null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "Basecamp" WHERE id IN (${BC1}, ${BC2}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function visibleDelegasiPanitia(tx: Tx, userId: string) {
  await setScope(tx, 'UNIT', null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "DelegasiSafari" WHERE id IN (${DG2}, ${DG3}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function visibleJurnalId(tx: Tx, userId: string, scope: string, jurnalId: string) {
  await setScope(tx, scope, null, userId)
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "JurnalHarianSafari" WHERE id = ${jurnalId}`
  return rows.map((r) => r.id)
}

async function visibleJurnal(tx: Tx) {
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "JurnalHarianSafari" WHERE id = ${JR1}`
  return rows.map((r) => r.id)
}

async function visibleLembaga(tx: Tx) {
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT id FROM "Lembaga" WHERE id IN (${L1}, ${L2}, ${L3}) ORDER BY id`
  return rows.map((r) => r.id)
}

async function main() {
  console.log(`→ DATABASE_URL role check (${(process.env.DATABASE_URL ?? '').replace(/:[^:@/]+@/, ':***@').split('?')[0]})`)

  const [role] = await prisma.$queryRaw<{ current_user: string; rolsuper: boolean; rolbypassrls: boolean }[]>`
    SELECT current_user, rolsuper, rolbypassrls FROM pg_roles WHERE rolname = current_user`
  check('role is not superuser', role.rolsuper, false)
  check('role does not bypass RLS', role.rolbypassrls, false)

  const tables = await prisma.$queryRaw<{ relname: string; relrowsecurity: boolean; relforcerowsecurity: boolean }[]>`
    SELECT c.relname, c.relrowsecurity, c.relforcerowsecurity
    FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relname = ANY(${TENANT_TABLES})`
  check('every tenant table has FORCE RLS', [tables.filter((t) => t.relrowsecurity && t.relforcerowsecurity).length, tables.length], [TENANT_TABLES.length, TENANT_TABLES.length])

  const policies = await prisma.$queryRaw<{ policyname: string }[]>`
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename = ANY(${TENANT_TABLES})`
  const policyNames = new Set(policies.map((p) => p.policyname))
  const expectedPolicies = TENANT_TABLES.flatMap((t) =>
    ['select', 'insert', 'update', 'delete'].map((cmd) => `${t}_tenant_${cmd}`),
  )
  check('4 tenant policies on every tenant table', expectedPolicies.filter((n) => !policyNames.has(n)), [])

  // PanitiaSafariDaerah (ADR-018 PR-4) memakai nama policy sendiri, bukan pola _tenant_.
  const panitiaPolicies = await prisma.$queryRaw<{ policyname: string }[]>`
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'PanitiaSafariDaerah'`
  const panitiaPolicyNames = new Set(panitiaPolicies.map((p) => p.policyname))
  check('panitia_* policies exist (PR-4)', ['panitia_select', 'panitia_insert', 'panitia_update', 'panitia_delete'].filter((n) => !panitiaPolicyNames.has(n)), [])
  check('old panitia tenant policies removed', ['PanitiaSafariDaerah_tenant_select', 'PanitiaSafariDaerah_tenant_insert', 'PanitiaSafariDaerah_tenant_update', 'PanitiaSafariDaerah_tenant_delete'].filter((n) => panitiaPolicyNames.has(n)), [])

  try {
    await prisma.$transaction(async (tx) => {
      await setScope(tx, 'PUSAT')
      await tx.$executeRaw`INSERT INTO "User"(id, email, name, role, "accountType", "updatedAt") VALUES
        (${USER_A}, 'rls-verify-a@test.invalid', 'RLS A', 'DELEGASI_SAFARI_DAERAH', 'PERSONAL', now()),
        (${USER_B}, 'rls-verify-b@test.invalid', 'RLS B', 'DELEGASI_SAFARI_DAERAH', 'PERSONAL', now()),
        (${USER_C}, 'rls-verify-c@test.invalid', 'RLS C', 'DELEGASI_SAFARI_DAERAH', 'PERSONAL', now())`
      await tx.$executeRaw`INSERT INTO "UnitOrganisasi"(id, "namaUnit", "levelCode", "updatedAt") VALUES
        (${U1}, 'RLS Unit 1', 'RLS_TEST_1', now()),
        (${U2}, 'RLS Unit 2', 'RLS_TEST_2', now())`
      await tx.$executeRaw`INSERT INTO "Lembaga"(id, "namaLembaga", "namaPimpinan", "alamatLengkap", kategori, "unitId", "createdById", "updatedAt") VALUES
        (${L1}, 'RLS Self', 'Pimpinan', 'Alamat', 'INTERNAL', NULL, ${USER_A}, now()),
        (${L2}, 'RLS Unit 1', 'Pimpinan', 'Alamat', 'INTERNAL', ${U1}, ${USER_B}, now()),
        (${L3}, 'RLS Unit 2', 'Pimpinan', 'Alamat', 'INTERNAL', ${U2}, ${USER_B}, now())`
      await tx.$executeRaw`INSERT INTO "Letter"(id, type, pengirim, perihal, "isiSurat", "verificationSlug", "createdById", "unitId", "updatedAt", "deletedAt") VALUES
        (${LT1}, 'KELUAR', 'PUSAT', 'Publik', 'isi', 'rls-verify-public', ${USER_A}, ${U1}, now(), NULL),
        (${LT2}, 'KELUAR', 'PUSAT', 'Terhapus', 'isi', 'rls-verify-deleted', ${USER_A}, ${U1}, now(), now()),
        (${LT3}, 'KELUAR', 'PUSAT', 'Tanpa slug', 'isi', NULL, ${USER_A}, ${U1}, now(), NULL)`
      await tx.$executeRaw`INSERT INTO "User"(id, email, name, role, "accountType", "updatedAt") VALUES
        (${MGR}, 'rls-verify-mgr@test.invalid', 'RLS Mgr', 'OWNER', 'PERSONAL', now())`
      await setScope(tx, 'PUSAT', null, MGR)
      await tx.$executeRaw`INSERT INTO "TitikMukim"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt") VALUES
        (${TM1}, 'TM 1', 'Alamat', 'Jawa Timur', 'Surabaya', 'Kec', 'Desa', ${U1}, now()),
        (${TM2}, 'TM 2', 'Alamat', 'Jawa Timur', 'Sidoarjo', 'Kec', 'Desa', ${U2}, now())`
      await tx.$executeRaw`INSERT INTO "TitikDakwah"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt") VALUES
        (${TD1}, 'TD 1', 'Alamat', 'Jawa Timur', 'Surabaya', 'Kec', 'Desa', ${U1}, now()),
        (${TD2}, 'TD 2', 'Alamat', 'Jawa Timur', 'Sidoarjo', 'Kec', 'Desa', ${U2}, now())`
      await tx.$executeRaw`INSERT INTO "DelegasiSafari"(id, "titikMukimId", "titikDakwahId", "userId", "namaLengkap", "noHp", "unitId", "updatedAt") VALUES
        (${DG1}, ${TM1}, ${TD1}, ${USER_A}, 'Delegasi A', '0812', ${U1}, now())`

      // Fixture panitia (ADR-018 PR-4): insert sebagai pengelola agar lolos policy baru.
      await setScope(tx, 'PUSAT', null, MGR)
      await tx.$executeRaw`INSERT INTO "User"(id, email, name, role, "accountType", "updatedAt") VALUES
        (${CONTENTU}, 'rls-verify-content@test.invalid', 'RLS Content', 'CONTENT_MANAGER', 'PERSONAL', now()),
        (${PWU}, 'rls-verify-pw@test.invalid', 'RLS PW', 'PW', 'ORGANIZATIONAL', now()),
        (${PC1U}, 'rls-verify-pc1@test.invalid', 'RLS PC1', 'PC', 'ORGANIZATIONAL', now()),
        (${PC2U}, 'rls-verify-pc2@test.invalid', 'RLS PC2', 'PC', 'ORGANIZATIONAL', now()),
        (${PANU}, 'rls-verify-panitia@test.invalid', 'RLS Panitia', 'PANITIA_SAFARI_DAERAH', 'PERSONAL', now()),
        (${PANU2}, 'rls-verify-panitia2@test.invalid', 'RLS Panitia 2', 'PANITIA_SAFARI_DAERAH', 'PERSONAL', now()),
        (${ABS}, 'rls-verify-abs@test.invalid', 'RLS ABS', 'ADMIN_BIDANG_SAFARI', 'PERSONAL', now())`
      await tx.$executeRaw`INSERT INTO "UnitOrganisasi"(id, "namaUnit", "levelCode", "parentId", "updatedAt") VALUES
        (${P0}, 'RLS PP', 'RLS_TEST_PP', NULL, now()),
        (${P1}, 'RLS PW', 'RLS_TEST_PW', ${P0}, now()),
        (${P2}, 'RLS PC1', 'RLS_TEST_PC1', ${P1}, now()),
        (${P3}, 'RLS PC2', 'RLS_TEST_PC2', ${P1}, now())`
      await tx.$executeRaw`INSERT INTO "OrganizationalAccount"(id, "userId", "unitId", "updatedAt") VALUES
        ('rls_verify_oa_pw', ${PWU}, ${P1}, now()),
        ('rls_verify_oa_pc1', ${PC1U}, ${P2}, now()),
        ('rls_verify_oa_pc2', ${PC2U}, ${P3}, now())`
      await tx.$executeRaw`INSERT INTO "PanitiaSafariDaerah"(id, "kodeIndeks", nama, tingkat, "unitId", "updatedAt") VALUES
        (${PAN1}, 'RLS.TEST.1', 'Panitia PC1', 'PC', ${P2}, now()),
        (${PAN2}, 'RLS.TEST.2', 'Panitia PC2', 'PC', ${P3}, now())`
      await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt") VALUES
        (${LAP1}, ${PAN1}, '2026-ramadan', 'DRAFT', ${MGR}, ${P2}, now()),
        (${LAP2}, ${PAN2}, '2026-ramadan', 'DIKIRIM', ${MGR}, ${P3}, now())`
      await tx.$executeRaw`INSERT INTO "UserPanitia"(id, "userId", "panitiaSafariDaerahId", "updatedAt") VALUES
        (${UP1}, ${PANU}, ${PAN1}, now()),
        (${UP2}, ${PANU2}, ${PAN2}, now())`
      await tx.$executeRaw`INSERT INTO "DelegasiSafari"(id, "titikMukimId", "titikDakwahId", "userId", "namaLengkap", "noHp", "unitId", "panitiaSafariDaerahId", "updatedAt") VALUES
        (${DG2}, ${TM1}, ${TD1}, ${USER_B}, 'Delegasi Pan1', '0813', ${P2}, ${PAN1}, now()),
        (${DG3}, ${TM2}, ${TD2}, ${USER_C}, 'Delegasi Pan2', '0814', ${P3}, ${PAN2}, now())`
      await tx.$executeRaw`INSERT INTO "JurnalHarianSafari"(id, "delegasiId", tanggal, "kultumDilaksanakan", "updatedAt") VALUES
        (${JR1}, ${DG1}, now(), true, now()),
        (${JR2}, ${DG2}, now(), true, now())`
      await tx.$executeRaw`INSERT INTO "Basecamp"(id, nama, alamat, provinsi, kabupaten, kecamatan, "panitiaSafariDaerahId", "unitId", "updatedAt") VALUES
        (${BC1}, 'BC Pan1', 'Alamat', 'Jawa Timur', 'Kediri', 'Kec', ${PAN1}, ${P2}, now()),
        (${BC2}, 'BC Legacy', 'Alamat', 'Jawa Timur', 'Surabaya', 'Kec', NULL, NULL, now())`
      await tx.$executeRaw`INSERT INTO "TitikMukim"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt") VALUES
        (${TM3}, 'TM 3', 'Alamat', 'Jawa Timur', 'Kediri', 'Kec', 'Desa', ${P2}, now()),
        (${TM4}, 'TM 4', 'Alamat', 'Jawa Timur', 'Malang', 'Kec', 'Desa', ${P3}, now())`
      await tx.$executeRaw`INSERT INTO "TitikDakwah"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt") VALUES
        (${TD3}, 'TD 3', 'Alamat', 'Jawa Timur', 'Kediri', 'Kec', 'Desa', ${P2}, now()),
        (${TD4}, 'TD 4', 'Alamat', 'Jawa Timur', 'Malang', 'Kec', 'Desa', ${P3}, now())`
      await tx.$executeRaw`INSERT INTO "Mediator"(id, nama, "noHp", kecamatan, kabupaten, provinsi, "updatedAt") VALUES
        (${MED1}, 'Mediator Uji', '0812', 'Kec', 'Kab', 'Prov', now())`
      await tx.$executeRaw`INSERT INTO "LaporanSidak"(id, "delegasiId", "penilaiId", "tanggalSidak", "kondisiKegiatan", "kondisiDelegasi", "updatedAt") VALUES
        (${LS1}, ${DG2}, ${MGR}, now(), 'Kegiatan', 'Delegasi', now()),
        (${LS2}, ${DG3}, ${MGR}, now(), 'Kegiatan', 'Delegasi', now())`
      await tx.$executeRaw`INSERT INTO "DelegasiMediator"(id, "delegasiId", "mediatorId", tanggal) VALUES
        (${LM1}, ${DG2}, ${MED1}, now())`
      await tx.$executeRaw`INSERT INTO "DelegasiBasecamp"(id, "delegasiId", "basecampId", "tanggalMasuk") VALUES
        (${LB1}, ${DG2}, ${BC1}, now())`

      // Unique parsial (ADR-019): satu akun satu delegasi aktif, baris terhapus tidak dihitung.
      await tx.$executeRaw`SAVEPOINT sp_dg_unique`
      const dgDup = await tx.$executeRaw`INSERT INTO "DelegasiSafari"(id, "titikMukimId", "titikDakwahId", "userId", "namaLengkap", "noHp", "unitId", "updatedAt")
        VALUES ('rls_verify_dg_dup', ${TM2}, ${TD2}, ${USER_A}, 'Duplikat', '0899', ${U1}, now())`
        .then(() => 'inserted', (error: unknown) => error instanceof Prisma.PrismaClientKnownRequestError && error.meta?.code === '23505' ? 'unique' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_dg_unique`
      check('DELEGASI: akun dengan delegasi aktif tidak bisa ditambah lagi (unique parsial)', dgDup, 'unique')
      await tx.$executeRaw`SAVEPOINT sp_dg_unique_del`
      await tx.$executeRaw`UPDATE "DelegasiSafari" SET "deletedAt" = now() WHERE id = ${DG3}`
      const dgAfterDel = await tx.$executeRaw`INSERT INTO "DelegasiSafari"(id, "titikMukimId", "titikDakwahId", "userId", "namaLengkap", "noHp", "unitId", "updatedAt")
        VALUES ('rls_verify_dg_after_del', ${TM1}, ${TD1}, ${USER_C}, 'Ganti', '0898', ${U1}, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_dg_unique_del`
      check('DELEGASI: delegasi terhapus tidak menghalangi akun yang sama', dgAfterDel, 'inserted')

      await setScope(tx, null)
      check('no context: Lembaga invisible', (await visibleLembaga(tx)).length, 0)
      check('no context: Letter invisible', (await tx.$queryRaw<{ id: string }[]>`SELECT id FROM "Letter" WHERE id IN (${LT1}, ${LT2}, ${LT3})`).length, 0)

      await setScope(tx, 'UNIT', U1)
      check('UNIT 1: sees own unit only', await visibleLembaga(tx), [L2])
      await setScope(tx, 'UNIT', U2)
      check('UNIT 2: sees own unit only', await visibleLembaga(tx), [L3])
      await setScope(tx, 'UNIT', U1, USER_A)
      check('UNIT 1: SELF row from another unit stays hidden', (await visibleLembaga(tx)).includes(L1), false)

      await setScope(tx, 'PUSAT')
      check('PUSAT: sees all', (await visibleLembaga(tx)).length, 3)

      await setScope(tx, 'SELF', null, USER_A)
      check('SELF: sees own created row only', await visibleLembaga(tx), [L1])
      check('SELF: delegate sees own jurnal', await visibleJurnal(tx), [JR1])
      await setScope(tx, null)
      check('no context: Jurnal invisible', (await visibleJurnal(tx)).length, 0)
      // Titik (ADR-019 pendukung): policy berbasis aktor (app.user_id), bukan scope GUC.
      check('TITIK: manager sees all mukim', await visibleTitikMukim(tx, MGR), [TM1, TM2, TM3, TM4])
      check('TITIK: PW ancestor sees descendant mukim', await visibleTitikMukim(tx, PWU), [TM3, TM4])
      check('TITIK: PC1 sees own mukim only', await visibleTitikMukim(tx, PC1U), [TM3])
      check('TITIK: panitia acct sees own unit mukim', await visibleTitikMukim(tx, PANU), [TM3])
      check('TITIK: delegasi sees own unit mukim', await visibleTitikMukim(tx, USER_B), [TM3])
      check('TITIK: delegasi A sees U1 mukim', await visibleTitikMukim(tx, USER_A), [TM1])
      check('TITIK: CONTENT_MANAGER sees no mukim', await visibleTitikMukim(tx, CONTENTU), [])
      check('TITIK: no user sees no mukim', await visibleTitikMukim(tx, ''), [])
      check('TITIK: manager sees all dakwah', await visibleTitikDakwah(tx, MGR), [TD1, TD2, TD3, TD4])
      check('TITIK: PC1 sees own dakwah only', await visibleTitikDakwah(tx, PC1U), [TD3])

      // Panitia (ADR-018 PR-4): policy membaca app.user_id + OrganizationalAccount,
      // bukan app.scope/app.unit_id. Scope di setScope hanya pemicu konteks.
      check('PANITIA: manager sees all', await visiblePanitia(tx, MGR), [PAN1, PAN2])
      check('PANITIA: CONTENT_MANAGER (scope PUSAT) sees none', await visiblePanitia(tx, CONTENTU), [])
      check('PANITIA: PC1 sees own only', await visiblePanitia(tx, PC1U), [PAN1])
      check('PANITIA: PC2 sees own only', await visiblePanitia(tx, PC2U), [PAN2])
      check('PANITIA: PW ancestor sees descendants', await visiblePanitia(tx, PWU), [PAN1, PAN2])
      check('PANITIA: panitia account mapped sees own committee', await visiblePanitia(tx, PANU), [PAN1])
      check('PANITIA: panitia account mapped sees own only', await visiblePanitia(tx, PANU2), [PAN2])
      check('PANITIA: no user sees none', await visiblePanitia(tx, ''), [])
      check('LAPORAN1: manager sees all', await visibleLaporan1(tx, MGR), [LAP1, LAP2])
      check('LAPORAN1: PC1 sees own only', await visibleLaporan1(tx, PC1U), [LAP1])
      check('LAPORAN1: PC2 sees own only', await visibleLaporan1(tx, PC2U), [LAP2])
      check('LAPORAN1: PW ancestor sees descendants', await visibleLaporan1(tx, PWU), [LAP1, LAP2])
      check('LAPORAN1: panitia acct2 sees other only', await visibleLaporan1(tx, PANU2), [LAP2])
      check('USERPANITIA: manager sees mapping', await visibleUserPanitia(tx, MGR), [UP1])
      check('USERPANITIA: mapped user sees own', await visibleUserPanitia(tx, PANU), [UP1])
      check('USERPANITIA: other user sees none', await visibleUserPanitia(tx, PC1U), [])
      check('LAPORAN1: panitia acct mapped sees own', await visibleLaporan1(tx, PANU), [LAP1])
      check('BASECAMP: panitia acct sees own + legacy', await visibleBasecamp(tx, PANU), [BC2, BC1])
      check('BASECAMP: other panitia acct sees no BC1', (await visibleBasecamp(tx, PANU2)).includes(BC1), false)
      check('BASECAMP: legacy row visible to UNIT scope', (await visibleBasecamp(tx, PC2U)).includes(BC2), true)
      check('DELEGASI: panitia acct sees own delegasi only', await visibleDelegasiPanitia(tx, PANU), [DG2])

      // --- Pendukung (ADR-019): tulis titik/mediator/sidak/tautan ---
      // Insert ditolak membatalkan transaksi; bungkus savepoint agar bisa lanjut.
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_tm_pan_ins`
      const tmPanIns = await tx.$executeRaw`INSERT INTO "TitikMukim"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt")
        VALUES ('rls_verify_tm_ins_pan', 'TM Tes', 'Alamat', 'Jawa Timur', 'Kediri', 'Kec', 'Desa', ${P2}, now())`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_tm_pan_ins`
      check('TITIK: panitia insert own unit', tmPanIns, 'inserted')
      await tx.$executeRaw`SAVEPOINT sp_tm_pan_ins2`
      const tmPanIns2 = await tx.$executeRaw`INSERT INTO "TitikMukim"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt")
        VALUES ('rls_verify_tm_ins_pan2', 'TM Tes', 'Alamat', 'Jawa Timur', 'Malang', 'Kec', 'Desa', ${P3}, now())`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_tm_pan_ins2`
      check('TITIK: panitia insert other unit denied', tmPanIns2, 'denied')
      await setScope(tx, 'UNIT', null, USER_B)
      await tx.$executeRaw`SAVEPOINT sp_tm_dg_ins`
      const tmDgIns = await tx.$executeRaw`INSERT INTO "TitikMukim"(id, "nama", "alamat", provinsi, kabupaten, kecamatan, desa, "unitId", "updatedAt")
        VALUES ('rls_verify_tm_ins_dg', 'TM Tes', 'Alamat', 'Jawa Timur', 'Kediri', 'Kec', 'Desa', ${P2}, now())`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_tm_dg_ins`
      check('TITIK: delegasi insert titik denied', tmDgIns, 'denied')
      await setScope(tx, 'UNIT', null, PANU2)
      const tmPan2Upd = await tx.$executeRaw`UPDATE "TitikMukim" SET nama = 'Hacked' WHERE id = ${TM3}`
      check('TITIK: panitia lain cannot update others titik', tmPan2Upd, 0)
      await setScope(tx, 'UNIT', null, PC1U)
      const tmPcUpd = await tx.$executeRaw`UPDATE "TitikMukim" SET nama = 'TM 3 Baru' WHERE id = ${TM3}`
      check('TITIK: PC1 can update own titik', tmPcUpd, 1)
      await setScope(tx, 'UNIT', null, PANU)
      const tmPanDel = await tx.$executeRaw`DELETE FROM "TitikMukim" WHERE id = ${TM3}`
      check('TITIK: panitia cannot delete titik', tmPanDel, 0)
      await setScope(tx, 'UNIT', null, MGR)
      const tmMgrDel = await tx.$executeRaw`DELETE FROM "TitikMukim" WHERE id = ${TM4}`
      check('TITIK: manager can delete titik', tmMgrDel, 1)

      check('MEDIATOR: delegasi can read registry', await visibleMediator(tx, USER_B), [MED1])
      check('MEDIATOR: CONTENT_MANAGER sees none', await visibleMediator(tx, CONTENTU), [])
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_med_pan_ins`
      const medPanIns = await tx.$executeRaw`INSERT INTO "Mediator"(id, nama, "noHp", kecamatan, kabupaten, provinsi, "updatedAt")
        VALUES ('rls_verify_med_pan', 'Med Pan', '0812', 'Kec', 'Kab', 'Prov', now())`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_med_pan_ins`
      check('MEDIATOR: panitia insert ok', medPanIns, 'inserted')
      await setScope(tx, 'UNIT', null, USER_B)
      await tx.$executeRaw`SAVEPOINT sp_med_dg_ins`
      const medDgIns = await tx.$executeRaw`INSERT INTO "Mediator"(id, nama, "noHp", kecamatan, kabupaten, provinsi, "updatedAt")
        VALUES ('rls_verify_med_dg', 'Med Dg', '0812', 'Kec', 'Kab', 'Prov', now())`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_med_dg_ins`
      check('MEDIATOR: delegasi insert denied', medDgIns, 'denied')
      await setScope(tx, 'UNIT', null, PWU)
      const medPwUpd = await tx.$executeRaw`UPDATE "Mediator" SET nama = 'Hacked' WHERE id = ${MED1}`
      check('MEDIATOR: PW cannot update mediator (manager only)', medPwUpd, 0)
      await setScope(tx, 'UNIT', null, MGR)
      const medMgrUpd = await tx.$executeRaw`UPDATE "Mediator" SET nama = 'Mediator Baru' WHERE id = ${MED1}`
      check('MEDIATOR: manager can update mediator', medMgrUpd, 1)

      check('SIDAK: manager sees all', await visibleSidak(tx, MGR), [LS1, LS2])
      check('SIDAK: PW ancestor sees descendants', await visibleSidak(tx, PWU), [LS1, LS2])
      check('SIDAK: PC1 sees own scope only', await visibleSidak(tx, PC1U), [LS1])
      check('SIDAK: panitia sees none', await visibleSidak(tx, PANU), [])
      check('SIDAK: delegasi sees none', await visibleSidak(tx, USER_B), [])
      await setScope(tx, 'UNIT', null, PWU)
      await tx.$executeRaw`SAVEPOINT sp_sid_pw_ins`
      const sidPwIns = await tx.$executeRaw`INSERT INTO "LaporanSidak"(id, "delegasiId", "penilaiId", "tanggalSidak", "kondisiKegiatan", "kondisiDelegasi", "updatedAt")
        VALUES ('rls_verify_sid_pw', ${DG2}, ${PWU}, now(), 'Kegiatan', 'Delegasi', now())`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_sid_pw_ins`
      check('SIDAK: PW insert in scope ok', sidPwIns, 'inserted')
      await setScope(tx, 'UNIT', null, PC1U)
      await tx.$executeRaw`SAVEPOINT sp_sid_pc_ins`
      const sidPcIns = await tx.$executeRaw`INSERT INTO "LaporanSidak"(id, "delegasiId", "penilaiId", "tanggalSidak", "kondisiKegiatan", "kondisiDelegasi", "updatedAt")
        VALUES ('rls_verify_sid_pc', ${DG3}, ${PC1U}, now(), 'Kegiatan', 'Delegasi', now())`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_sid_pc_ins`
      check('SIDAK: PC1 insert out of scope denied', sidPcIns, 'denied')
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_sid_pan_ins`
      const sidPanIns = await tx.$executeRaw`INSERT INTO "LaporanSidak"(id, "delegasiId", "penilaiId", "tanggalSidak", "kondisiKegiatan", "kondisiDelegasi", "updatedAt")
        VALUES ('rls_verify_sid_pan', ${DG2}, ${PANU}, now(), 'Kegiatan', 'Delegasi', now())`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_sid_pan_ins`
      check('SIDAK: panitia insert denied', sidPanIns, 'denied')

      check('LINKMED: panitia pemilik sees link', await visibleDelegasiMediator(tx, PANU), [LM1])
      check('LINKMED: panitia lain sees none', await visibleDelegasiMediator(tx, PANU2), [])
      check('LINKMED: delegasi sees own link', await visibleDelegasiMediator(tx, USER_B), [LM1])
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_lm_pan_ins`
      const lmPanIns = await tx.$executeRaw`INSERT INTO "DelegasiMediator"(id, "delegasiId", "mediatorId", tanggal)
        VALUES ('rls_verify_lm_pan', ${DG2}, ${MED1}, '2026-01-01')`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lm_pan_ins`
      check('LINKMED: panitia pemilik insert ok', lmPanIns, 'inserted')
      await setScope(tx, 'UNIT', null, PANU2)
      await tx.$executeRaw`SAVEPOINT sp_lm_pan2_ins`
      const lmPan2Ins = await tx.$executeRaw`INSERT INTO "DelegasiMediator"(id, "delegasiId", "mediatorId", tanggal)
        VALUES ('rls_verify_lm_pan2', ${DG2}, ${MED1}, '2026-01-02')`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lm_pan2_ins`
      check('LINKMED: panitia lain insert denied', lmPan2Ins, 'denied')
      await setScope(tx, 'UNIT', null, USER_B)
      await tx.$executeRaw`SAVEPOINT sp_lm_dg_ins`
      const lmDgIns = await tx.$executeRaw`INSERT INTO "DelegasiMediator"(id, "delegasiId", "mediatorId", tanggal)
        VALUES ('rls_verify_lm_dg', ${DG2}, ${MED1}, '2026-01-03')`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lm_dg_ins`
      check('LINKMED: delegasi insert own link denied', lmDgIns, 'denied')

      check('LINKBC: panitia pemilik sees link', await visibleDelegasiBasecamp(tx, PANU), [LB1])
      check('LINKBC: delegasi sees own link', await visibleDelegasiBasecamp(tx, USER_B), [LB1])
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_lb_pan_ins`
      const lbPanIns = await tx.$executeRaw`INSERT INTO "DelegasiBasecamp"(id, "delegasiId", "basecampId", "tanggalMasuk")
        VALUES ('rls_verify_lb_pan', ${DG2}, ${BC1}, '2026-01-01')`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lb_pan_ins`
      check('LINKBC: panitia pemilik insert ok', lbPanIns, 'inserted')
      await setScope(tx, 'UNIT', null, PANU2)
      await tx.$executeRaw`SAVEPOINT sp_lb_pan2_ins`
      const lbPan2Ins = await tx.$executeRaw`INSERT INTO "DelegasiBasecamp"(id, "delegasiId", "basecampId", "tanggalMasuk")
        VALUES ('rls_verify_lb_pan2', ${DG2}, ${BC1}, '2026-01-02')`
        .then(() => 'inserted', (error: unknown) => isRlsDenial(error) ? 'denied' : 'other')
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lb_pan2_ins`
      check('LINKBC: panitia lain insert denied', lbPan2Ins, 'denied')

      await setScope(tx, 'UNIT', null, PWU)
      const pwUpdated = await tx.$executeRaw`UPDATE "PanitiaSafariDaerah" SET nama = 'Hacked' WHERE id = ${PAN1}`
      check('PANITIA: PW ancestor cannot update descendant', pwUpdated, 0)
      await setScope(tx, 'UNIT', null, PC1U)
      const pcUpdated = await tx.$executeRaw`UPDATE "PanitiaSafariDaerah" SET nama = 'Panitia PC1 Baru' WHERE id = ${PAN1}`
      check('PANITIA: PC1 can update own', pcUpdated, 1)
      const pcDeleted = await tx.$executeRaw`DELETE FROM "PanitiaSafariDaerah" WHERE id = ${PAN2}`
      check('PANITIA: PC1 cannot hard-delete PC2 row', pcDeleted, 0)
      await setScope(tx, 'UNIT', null, PANU)
      const panUpdated = await tx.$executeRaw`UPDATE "PanitiaSafariDaerah" SET nama = 'Hacked' WHERE id = ${PAN1}`
      check('PANITIA: panitia account cannot update own committee', panUpdated, 0)

      await setScope(tx, 'PUBLIC')
      check('PUBLIC: no Lembaga access', (await visibleLembaga(tx)).length, 0)
      const publicLetters = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM "Letter" WHERE id IN (${LT1}, ${LT2}, ${LT3}) ORDER BY id`
      check('PUBLIC: only verifiable, undeleted letters', publicLetters.map((r) => r.id), [LT1])

      await setScope(tx, 'UNIT', U1)
      await tx.$executeRaw`UPDATE "Letter" SET "deletedAt" = now() WHERE id = ${LT1}`
      await setScope(tx, 'PUBLIC')
      const afterSoftDelete = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM "Letter" WHERE id IN (${LT1}, ${LT2}, ${LT3}) ORDER BY id`
      check('PUBLIC: soft-deleted letter drops out', afterSoftDelete.length, 0)

      await setScope(tx, 'UNIT', U1)
      const deleted = await tx.$executeRaw`DELETE FROM "Lembaga" WHERE id = ${L3}`
      check('UNIT 1: cannot delete UNIT 2 row', deleted, 0)

      // A denied INSERT aborts the transaction, so wrap each in a savepoint to
      // continue afterwards; the final throw rolls everything back.
      await tx.$executeRaw`SAVEPOINT sp_lembaga_insert`
      const insertDenied = await tx.$executeRaw`INSERT INTO "Lembaga"(id, "namaLembaga", "namaPimpinan", "alamatLengkap", kategori, "unitId", "updatedAt")
        VALUES ('rls_verify_forbidden', 'Forbidden', 'Pimpinan', 'Alamat', 'INTERNAL', ${U2}, now())`
        .then(
          () => 'inserted',
          (error: unknown) => {
            if (!isRlsDenial(error)) throw error
            return 'denied'
          },
        )
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lembaga_insert`
      check('UNIT 1: cannot insert into UNIT 2', insertDenied, 'denied')

      await setScope(tx, 'UNIT', null, PC1U)
      await tx.$executeRaw`SAVEPOINT sp_panitia_insert`
      const panitiaInsertDenied = await tx.$executeRaw`INSERT INTO "PanitiaSafariDaerah"(id, "kodeIndeks", nama, tingkat, "unitId", "updatedAt")
        VALUES ('rls_verify_panitia_denied', 'RLS.TEST.DENIED', 'Forbidden', 'PC', ${P3}, now())`
        .then(
          () => 'inserted',
          (error: unknown) => {
            if (!isRlsDenial(error)) throw error
            return 'denied'
          },
        )
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_panitia_insert`
      check('PANITIA: PC1 cannot insert for PC2 unit', panitiaInsertDenied, 'denied')

      await setScope(tx, 'UNIT', null, PC1U)
      await tx.$executeRaw`SAVEPOINT sp_laporan_insert`
      const laporanInsertDenied = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_laporan_denied', ${PAN2}, '2026-ramadan', ${PC1U}, ${P3}, now())`
        .then(
          () => 'inserted',
          (error: unknown) => {
            if (!isRlsDenial(error)) throw error
            return 'denied'
          },
        )
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_laporan_insert`
      check('LAPORAN1: PC1 cannot insert for PC2 unit', laporanInsertDenied, 'denied')

      await setScope(tx, 'UNIT', null, PC1U)
      await tx.$executeRaw`SAVEPOINT sp_userpanitia_insert`
      const userPanitiaInsertDenied = await tx.$executeRaw`INSERT INTO "UserPanitia"(id, "userId", "panitiaSafariDaerahId", "updatedAt")
        VALUES ('rls_verify_userpanitia_denied', ${PC2U}, ${PAN2}, now())`
        .then(
          () => 'inserted',
          (error: unknown) => {
            if (!isRlsDenial(error)) throw error
            return 'denied'
          },
        )
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_userpanitia_insert`
      check('USERPANITIA: non-manager cannot insert mapping', userPanitiaInsertDenied, 'denied')
      // Akun panitia terpetakan (PANU -> PAN1): insert DRAFT panitianya sendiri boleh.
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_lap_pan_insert`
      const lapPanInsert = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_pan_ok', ${PAN1}, '2026-uji', 'DRAFT', ${PANU}, ${P2}, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lap_pan_insert`
      check('LAPORAN1: panitia acct can insert own DRAFT', lapPanInsert, 'inserted')

      // Akun panitia: insert untuk panitia lain ditolak.
      await tx.$executeRaw`SAVEPOINT sp_lap_pan_insert2`
      const lapPanInsert2 = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_pan_denied', ${PAN2}, '2026-uji', 'DRAFT', ${PANU}, ${P3}, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lap_pan_insert2`
      check('LAPORAN1: panitia acct cannot insert for PAN2', lapPanInsert2, 'denied')

      // Kasus campuran: panitia PAN2 tetapi unitId sendiri (P2) ditolak.
      await tx.$executeRaw`SAVEPOINT sp_lap_mixed`
      const lapMixed = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_mixed', ${PAN2}, '2026-uji', 'DRAFT', ${PANU}, ${P2}, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lap_mixed`
      check('LAPORAN1: mixed panitia/unit insert denied', lapMixed, 'denied')

      // Panitia terpetakan: UPDATE DRAFT miliknya boleh.
      const lapPanUpdateDraft = await tx.$executeRaw`UPDATE "LaporanSafariI" SET "jumlahDelegasiWajib" = 3 WHERE id = ${LAP1}`
      check('LAPORAN1: panitia acct can update own DRAFT', lapPanUpdateDraft, 1)

      // Panitia: DELETE laporan (DRAFT) ditolak (DELETE hanya pengelola untuk DRAFT).
      const lapPanDelete = await tx.$executeRaw`DELETE FROM "LaporanSafariI" WHERE id = ${LAP1}`
      check('LAPORAN1: panitia acct cannot delete DRAFT', lapPanDelete, 0)

      // Panitia: kirim DRAFT -> DIKIRIM boleh (final).
      const lapPanSend = await tx.$executeRaw`UPDATE "LaporanSafariI" SET status = 'DIKIRIM' WHERE id = ${LAP1}`
      check('LAPORAN1: panitia acct can send DRAFT->DIKIRIM', lapPanSend, 1)

      // Setelah DIKIRIM: UPDATE oleh panitia = 0 baris.
      const lapSentUpdate = await tx.$executeRaw`UPDATE "LaporanSafariI" SET "jumlahDelegasiWajib" = 5 WHERE id = ${LAP1}`
      check('LAPORAN1: sent report cannot be updated by panitia', lapSentUpdate, 0)

      // Setelah DIKIRIM: UPDATE oleh pengelola juga 0 baris (policy USING status DRAFT;
      // trigger BEFORE UPDATE adalah pengaman tambahan untuk jalur bypass — tidak tercapai via policy).
      await setScope(tx, 'PUSAT', null, MGR)
      const lapMgrUpdateSent = await tx.$executeRaw`UPDATE "LaporanSafariI" SET periode = 'hack' WHERE id = ${LAP1}`
      check('LAPORAN1: sent report cannot be updated by manager', lapMgrUpdateSent, 0)
      const lapMgrSoftDeleteSent = await tx.$executeRaw`UPDATE "LaporanSafariI" SET "deletedAt" = now() WHERE id = ${LAP1}`
      check('LAPORAN1: sent report cannot be soft-deleted by manager', lapMgrSoftDeleteSent, 0)

      // ADMIN_BIDANG_SAFARI tidak boleh DELETE laporan DIKIRIM.
      await setScope(tx, 'UNIT', null, ABS)
      const lapAbsDeleteSent = await tx.$executeRaw`DELETE FROM "LaporanSafariI" WHERE id = ${LAP1}`
      check('LAPORAN1: ADMIN_BIDANG_SAFARI cannot delete DIKIRIM', lapAbsDeleteSent, 0)

      // OWNER (safari_is_owner_sekretariat) boleh hard DELETE laporan DIKIRIM, lalu panitia isi ulang.
      await setScope(tx, 'PUSAT', null, MGR)
      const lapOwnerDeleteSent = await tx.$executeRaw`DELETE FROM "LaporanSafariI" WHERE id = ${LAP1}`
      check('LAPORAN1: OWNER can hard-delete DIKIRIM', lapOwnerDeleteSent, 1)
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_lap_refill`
      const lapRefill = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_refill', ${PAN1}, '2026-ramadan', 'DRAFT', ${PANU}, ${P2}, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lap_refill`
      check('LAPORAN1: panitia can refill after OWNER delete', lapRefill, 'inserted')

      // Pengelola boleh DELETE laporan DRAFT.
      await setScope(tx, 'PUSAT', null, MGR)
      await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_draft_del', ${PAN2}, '2026-uji-del', 'DRAFT', ${MGR}, ${P3}, now())`
      const lapMgrDeleteDraft = await tx.$executeRaw`DELETE FROM "LaporanSafariI" WHERE id = 'rls_verify_lap_draft_del'`
      check('LAPORAN1: manager can delete DRAFT', lapMgrDeleteDraft, 1)

      // Unique (panitia, periode): insert kedua ditolak.
      await tx.$executeRaw`SAVEPOINT sp_lap_unique`
      const lapUnique = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_unique', ${PAN2}, '2026-ramadan', 'DRAFT', ${MGR}, ${P3}, now())`
        .then(() => 'inserted', (error: unknown) => {
          const code = (error as { meta?: { code?: string } })?.meta?.code
          if (code === '23505') return 'unique-denied'
          throw error
        })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lap_unique`
      check('LAPORAN1: duplicate (panitia,periode) rejected', lapUnique, 'unique-denied')

      // Status di luar enum baru ditolak.
      await tx.$executeRaw`SAVEPOINT sp_lap_enum`
      const lapEnum = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_enum', ${PAN2}, '2026-enum', 'DITERIMA', ${MGR}, ${P3}, now())`
        .then(() => 'inserted', (error: unknown) => {
          const code = (error as { meta?: { code?: string } })?.meta?.code
          if (code === '22P02') return 'enum-denied'
          throw error
        })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lap_enum`
      check('LAPORAN1: legacy status value rejected', lapEnum, 'enum-denied')

      // PC1 tanpa UserPanitia: INSERT laporan unitnya sendiri ditolak.
      await setScope(tx, 'UNIT', null, PC1U)
      await tx.$executeRaw`SAVEPOINT sp_lap_pc1_own`
      const pc1OwnInsert = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_pc1_own', ${PAN1}, '2026-uji', 'DRAFT', ${PC1U}, ${P2}, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lap_pc1_own`
      check('LAPORAN1: PC1 without mapping cannot insert own unit', pc1OwnInsert, 'denied')
      const pc1Update = await tx.$executeRaw`UPDATE "LaporanSafariI" SET periode = 'hack' WHERE id = ${LAP1}`
      check('LAPORAN1: PC1 without mapping cannot update', pc1Update, 0)

      // PW ancestor: tulis ditolak.
      await setScope(tx, 'UNIT', null, PWU)
      await tx.$executeRaw`SAVEPOINT sp_lap_pw_insert`
      const pwInsert = await tx.$executeRaw`INSERT INTO "LaporanSafariI"(id, "panitiaSafariDaerahId", periode, status, "createdById", "unitId", "updatedAt")
        VALUES ('rls_verify_lap_pw', ${PAN1}, '2026-uji', 'DRAFT', ${PWU}, ${P2}, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_lap_pw_insert`
      check('LAPORAN1: PW ancestor cannot insert', pwInsert, 'denied')

      // UserPanitia: non-pengelola tidak bisa update/delete; userId unik.
      await setScope(tx, 'UNIT', null, PC1U)
      const upUpdate = await tx.$executeRaw`UPDATE "UserPanitia" SET "panitiaSafariDaerahId" = ${PAN2} WHERE id = ${UP1}`
      check('USERPANITIA: non-manager cannot update mapping', upUpdate, 0)
      const upDelete = await tx.$executeRaw`DELETE FROM "UserPanitia" WHERE id = ${UP1}`
      check('USERPANITIA: non-manager cannot delete mapping', upDelete, 0)
      await setScope(tx, 'PUSAT', null, MGR)
      await tx.$executeRaw`SAVEPOINT sp_up_unique`
      const upUnique = await tx.$executeRaw`INSERT INTO "UserPanitia"(id, "userId", "panitiaSafariDaerahId", "updatedAt")
        VALUES ('rls_verify_up_dup', ${PANU}, ${PAN2}, now())`
        .then(() => 'inserted', (error: unknown) => {
          const code = (error as { meta?: { code?: string } })?.meta?.code
          if (code === '23505') return 'unique-denied'
          throw error
        })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_up_unique`
      check('USERPANITIA: userId unique enforced', upUnique, 'unique-denied')


      // Basecamp legacy (PR-6b fix 2): non-pengelola tidak bisa INSERT panitia NULL.
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_bc_insert_null`
      const bcInsertNull = await tx.$executeRaw`INSERT INTO "Basecamp"(id, nama, alamat, provinsi, kabupaten, kecamatan, "panitiaSafariDaerahId", "updatedAt")
        VALUES ('rls_verify_bc_null', 'BC Null', 'Alamat', 'Jawa Timur', 'Kediri', 'Kec', NULL, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_bc_insert_null`
      check('BASECAMP: non-manager cannot insert legacy (NULL panitia)', bcInsertNull, 'denied')

      // Panitia terpetakan tidak bisa UPDATE basecamp miliknya menjadi panitia NULL.
      await tx.$executeRaw`SAVEPOINT sp_bc_set_null`
      const bcSetNull = await tx.$executeRaw`UPDATE "Basecamp" SET "panitiaSafariDaerahId" = NULL WHERE id = ${BC1}`
        .then((n) => `updated:${n}`, (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_bc_set_null`
      check('BASECAMP: panitia cannot set panitia to NULL', bcSetNull, 'denied')

      // Non-pengelola tidak bisa UPDATE/DELETE basecamp legacy.
      const bcLegacyUpdate = await tx.$executeRaw`UPDATE "Basecamp" SET nama = 'Hacked' WHERE id = ${BC2}`
      check('BASECAMP: non-manager cannot update legacy', bcLegacyUpdate, 0)
      const bcLegacyDelete = await tx.$executeRaw`DELETE FROM "Basecamp" WHERE id = ${BC2}`
      check('BASECAMP: non-manager cannot delete legacy', bcLegacyDelete, 0)

      // Pengelola bisa semuanya (legacy insert/update/delete + berpanitia).
      await setScope(tx, 'PUSAT', null, MGR)
      await tx.$executeRaw`SAVEPOINT sp_bc_mgr_null`
      const bcMgrNull = await tx.$executeRaw`INSERT INTO "Basecamp"(id, nama, alamat, provinsi, kabupaten, kecamatan, "panitiaSafariDaerahId", "updatedAt")
        VALUES ('rls_verify_bc_mgr_null', 'BC Mgr', 'Alamat', 'Jawa Timur', 'Kediri', 'Kec', NULL, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_bc_mgr_null`
      check('BASECAMP: manager can insert legacy', bcMgrNull, 'inserted')
      const bcMgrUpdate = await tx.$executeRaw`UPDATE "Basecamp" SET nama = 'BC Legacy Baru' WHERE id = ${BC2}`
      check('BASECAMP: manager can update legacy', bcMgrUpdate, 1)
      await tx.$executeRaw`SAVEPOINT sp_bc_mgr_delete`
      const bcMgrDelete = await tx.$executeRaw`DELETE FROM "Basecamp" WHERE id = ${BC2}`
        .then((n) => `deleted:${n}`, (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_bc_mgr_delete`
      check('BASECAMP: manager can delete legacy', bcMgrDelete, 'deleted:1')

      // Jurnal (RLS ketat): delegasi sendiri boleh tulis jurnalnya.
      await setScope(tx, 'SELF', null, USER_A)
      check('JURNAL: delegasi sees own jurnal', await visibleJurnalId(tx, USER_A, 'SELF', JR1), [JR1])
      await tx.$executeRaw`SAVEPOINT sp_jr_insert_own`
      const jrInsertOwn = await tx.$executeRaw`INSERT INTO "JurnalHarianSafari"(id, "delegasiId", tanggal, "updatedAt")
        VALUES ('rls_verify_jr_own', ${DG1}, now() + interval '1 day', now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_insert_own`
      check('JURNAL: delegasi can insert own jurnal', jrInsertOwn, 'inserted')
      await tx.$executeRaw`SAVEPOINT sp_jr_insert_other`
      const jrInsertOther = await tx.$executeRaw`INSERT INTO "JurnalHarianSafari"(id, "delegasiId", tanggal, "updatedAt")
        VALUES ('rls_verify_jr_other', ${DG2}, now(), now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_insert_other`
      check('JURNAL: delegasi cannot insert other jurnal', jrInsertOther, 'denied')
      await tx.$executeRaw`SAVEPOINT sp_jr_move`
      const jrMove = await tx.$executeRaw`UPDATE "JurnalHarianSafari" SET "delegasiId" = ${DG2} WHERE id = ${JR1}`
        .then((n) => `updated:${n}`, (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_move`
      check('JURNAL: delegasi cannot move jurnal to other delegasi', jrMove, 'updated:0')
      const jrUpdateOwn = await tx.$executeRaw`UPDATE "JurnalHarianSafari" SET "catatanUmum" = 'ok' WHERE id = ${JR1}`
      check('JURNAL: delegasi cannot update own jurnal (terkunci)', jrUpdateOwn, 0)

      // Jurnal: panitia terpetakan hanya SELECT, tidak menulis.
      check('JURNAL: panitia acct can read panitia jurnal', await visibleJurnalId(tx, PANU, 'UNIT', JR2), [JR2])
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_jr_pan_insert`
      const jrPanInsert = await tx.$executeRaw`INSERT INTO "JurnalHarianSafari"(id, "delegasiId", tanggal, "updatedAt")
        VALUES ('rls_verify_jr_pan', ${DG2}, now(), now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_pan_insert`
      check('JURNAL: panitia acct cannot insert jurnal', jrPanInsert, 'denied')

      // Jurnal: PC dalam cakupan unit SELECT boleh, tulis ditolak.
      check('JURNAL: PC in scope can read jurnal', await visibleJurnalId(tx, PC1U, 'UNIT', JR2), [JR2])
      await setScope(tx, 'UNIT', null, PC1U)
      await tx.$executeRaw`SAVEPOINT sp_jr_pc_insert`
      const jrPcInsert = await tx.$executeRaw`INSERT INTO "JurnalHarianSafari"(id, "delegasiId", tanggal, "updatedAt")
        VALUES ('rls_verify_jr_pc', ${DG2}, now(), now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_pc_insert`
      check('JURNAL: PC cannot insert jurnal', jrPcInsert, 'denied')

      // Jurnal: pengelola semua.
      await setScope(tx, 'PUSAT', null, MGR)
      const jrMgrUpdate = await tx.$executeRaw`UPDATE "JurnalHarianSafari" SET "catatanUmum" = 'mgr' WHERE id = ${JR2}`
      check('JURNAL: manager can update any jurnal', jrMgrUpdate, 1)
      await tx.$executeRaw`SAVEPOINT sp_jr_mgr_delete`
      const jrMgrDelete = await tx.$executeRaw`DELETE FROM "JurnalHarianSafari" WHERE id = ${JR2}`
        .then((n) => `deleted:${n}`, (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_mgr_delete`
      check('JURNAL: manager can delete jurnal', jrMgrDelete, 'deleted:1')

      // PR-6b-3: ADMIN_BIDANG_SAFARI boleh UPDATE, tidak boleh DELETE; OWNER boleh DELETE.
      await setScope(tx, 'UNIT', null, ABS)
      const jrAbsUpdate = await tx.$executeRaw`UPDATE "JurnalHarianSafari" SET "catatanUmum" = 'abs' WHERE id = ${JR2}`
      check('JURNAL: ADMIN_BIDANG_SAFARI can update', jrAbsUpdate, 1)
      const jrAbsDelete = await tx.$executeRaw`DELETE FROM "JurnalHarianSafari" WHERE id = ${JR2}`
      check('JURNAL: ADMIN_BIDANG_SAFARI cannot delete', jrAbsDelete, 0)

      // Trigger identitas: pengelola pun tidak bisa mengubah delegasiId/tanggal.
      await setScope(tx, 'PUSAT', null, MGR)
      await tx.$executeRaw`SAVEPOINT sp_jr_identity`
      const jrIdentity = await tx.$executeRaw`UPDATE "JurnalHarianSafari" SET tanggal = now() + interval '1 day' WHERE id = ${JR2}`
        .then((n) => `updated:${n}`, (error: unknown) => {
          const code = (error as { meta?: { code?: string } })?.meta?.code
          if (code === 'P0001') return 'identity-denied'
          throw error
        })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_identity`
      check('JURNAL: manager cannot change tanggal (identity lock)', jrIdentity, 'identity-denied')

      // Trigger soft-delete: ADMIN_BIDANG_SAFARI tidak bisa soft-delete lewat UPDATE.
      await setScope(tx, 'UNIT', null, ABS)
      await tx.$executeRaw`SAVEPOINT sp_jr_softdel_abs`
      const jrSoftDelAbs = await tx.$executeRaw`UPDATE "JurnalHarianSafari" SET "deletedAt" = now() WHERE id = ${JR2}`
        .then((n) => `updated:${n}`, (error: unknown) => {
          const code = (error as { meta?: { code?: string } })?.meta?.code
          if (code === 'P0001' || code === '42501') return 'denied'
          throw error
        })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_softdel_abs`
      check('JURNAL: ADMIN_BIDANG_SAFARI cannot soft-delete via UPDATE', jrSoftDelAbs, 'denied')

      // OWNER boleh soft-delete lewat UPDATE (rollback savepoint).
      await setScope(tx, 'PUSAT', null, MGR)
      await tx.$executeRaw`SAVEPOINT sp_jr_softdel_owner`
      const jrSoftDelOwner = await tx.$executeRaw`UPDATE "JurnalHarianSafari" SET "deletedAt" = now() WHERE id = ${JR2}`
        .then((n) => `updated:${n}`, (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_jr_softdel_owner`
      check('JURNAL: OWNER can soft-delete via UPDATE', jrSoftDelOwner, 'updated:1')

      // DelegasiSafari: panitia hanya mengelola delegasi panitianya.
      await setScope(tx, 'UNIT', null, PANU)
      await tx.$executeRaw`SAVEPOINT sp_dg_insert_other`
      const dgInsertOther = await tx.$executeRaw`INSERT INTO "DelegasiSafari"(id, "titikMukimId", "titikDakwahId", "userId", "namaLengkap", "noHp", "unitId", "panitiaSafariDaerahId", "updatedAt")
        VALUES ('rls_verify_dg_denied', ${TM1}, ${TD1}, ${MGR}, 'Dilarang', '08', ${P3}, ${PAN2}, now())`
        .then(() => 'inserted', (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_dg_insert_other`
      check('DELEGASI: panitia acct cannot insert other panitia delegasi', dgInsertOther, 'denied')
      await tx.$executeRaw`SAVEPOINT sp_dg_move`
      const dgMove = await tx.$executeRaw`UPDATE "DelegasiSafari" SET "panitiaSafariDaerahId" = ${PAN2} WHERE id = ${DG2}`
        .then((n) => `updated:${n}`, (error: unknown) => { if (!isRlsDenial(error)) throw error; return 'denied' })
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT sp_dg_move`
      check('DELEGASI: panitia acct cannot move delegasi to other panitia', dgMove, 'denied')

      throw ROLLBACK
    }, { timeout: 120_000 })
  } catch (error) {
    if (error !== ROLLBACK) throw error
  }

  const leftovers = await prisma.$transaction(async (tx) => {
    await setScope(tx, 'PUSAT')
    return tx.$queryRaw<{ n: bigint }[]>`
      SELECT (SELECT count(*) FROM "Lembaga" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "Letter" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "User" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "UnitOrganisasi" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "TitikMukim" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "TitikDakwah" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "DelegasiSafari" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "JurnalHarianSafari" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "PanitiaSafariDaerah" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "OrganizationalAccount" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "LaporanSafariI" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "UserPanitia" WHERE id LIKE ${FIXTURE_PREFIX + '%'})
           + (SELECT count(*) FROM "Basecamp" WHERE id LIKE ${FIXTURE_PREFIX + '%'}) AS n`
  })
  check('fixtures rolled back', Number(leftovers[0].n), 0)

  console.log(failures.length === 0 ? '\n✅ RLS verification passed' : `\n❌ ${failures.length} check(s) failed`)
  process.exitCode = failures.length === 0 ? 0 : 1
}

main()
  .catch((error) => {
    console.error('❌ RLS verification error:', error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
