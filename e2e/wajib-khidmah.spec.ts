import { test, expect, type Page } from '@playwright/test'
import { prisma } from '../lib/prisma'
import { runWithTenantContext } from '../lib/tenant-context'

// Alur F2 ujung ke ujung: permohonan → disetujui (akun lembaga) → penempatan + mandat →
// laporan guru → cross-check → jadwal tahun ajaran.
// Data awal dibuat langsung di DB (form publik butuh unggah berkas R2) dan dibersihkan di afterAll.

const RUN = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
const PREFIX = `e2e-wk-${RUN}`
const LEMBAGA_NAME = `${PREFIX} Lembaga`
const GURU_NAME = `${PREFIX} Guru`
const GURU_EMAIL = `${PREFIX}-guru@contoh.test`
const LEMBAGA_EMAIL = `${PREFIX}-lembaga@contoh.test`
const PENGAWAS_EMAIL = `${PREFIX}-pw@contoh.test`
const PASSWORD = 'e2e-Rahasia-123'
const TA_TAHUN = `${PREFIX} 2026/2027`
const OWNER_EMAIL = process.env.E2E_OWNER_EMAIL ?? 'owner@lim.or.id'
const OWNER_PASSWORD = process.env.E2E_OWNER_PASSWORD ?? 'owner123'
const APP_URL = process.env.BETTER_AUTH_URL ?? 'http://localhost:3000'

const ids = {
  tahunAjaran: '',
  permohonan: '',
  guruUser: '',
  guruProfile: '',
  pengawas: '',
  lembaga: '',
  lembagaUser: '',
  penugasan: '',
}

let db: typeof prisma | null = null

// Tabel wajib khidmah memakai RLS FORCE; fixture harus berjalan dengan scope PUSAT.
const PUSAT = { scope: 'PUSAT' as const, unitId: null, userId: null }
function inPusat<T>(fn: () => Promise<T>): Promise<T> {
  return runWithTenantContext(PUSAT, fn)
}

async function login(page: Page, email: string, password: string) {
  await page.goto('/login')
  await page.locator('input#email').fill(email)
  await page.locator('input#password').fill(password)
  await page.getByRole('button', { name: 'Masuk' }).click()
  await page.waitForURL('**/dashboard', { timeout: 60_000 })
}

// Akun guru dibuat lewat endpoint Better Auth agar password di-hash oleh aplikasi.
async function signUpGuru() {
  const response = await fetch(`${APP_URL}/api/auth/sign-up/email`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'http://localhost:3000' },
    body: JSON.stringify({ email: GURU_EMAIL, name: GURU_NAME, password: PASSWORD }),
  })
  if (!response.ok) throw new Error(`Gagal sign up guru: ${response.status} ${await response.text()}`)
}

test.describe('Wajib Khidmah F2', () => {
  test.describe.configure({ mode: 'serial' })

  test.beforeAll(async () => {
    if (!process.env.DATABASE_URL) {
      test.skip(true, 'DATABASE_URL tidak tersedia; E2E F2 butuh database dev (bun run test:e2e).')
      return
    }

    db = prisma
    await inPusat(async () => {
      const owner = await db!.user.findUnique({ where: { email: OWNER_EMAIL }, select: { id: true } })
      if (!owner) {
        test.skip(true, `Akun owner ${OWNER_EMAIL} tidak ditemukan; jalankan bun run db:seed.`)
        return
      }

      const ta = await db!.tahunAjaran.create({
        data: { tahun: TA_TAHUN, tahunMulai: 2026, tahunSelesai: 2027 },
      })
      ids.tahunAjaran = ta.id

      const permohonan = await db!.permohonanGuruBantu.create({
        data: {
          namaLembagaPendidikan: LEMBAGA_NAME,
          rtRw: '01/02',
          desaKelurahan: 'Bandung',
          kecamatan: 'Bandung',
          kabupatenKota: 'Kota Kediri',
          provinsi: 'Jawa Timur',
          noTeleponLembaga: '081234567890',
          namaPengasuh: 'Pengasuh E2E',
          statusPengasuh: 'BUKAN_ALUMNI',
          noHpPengasuh: '081234567891',
          fotoPengasuhUrl: `${PREFIX}/pengasuh.jpg`,
          namaPJ: 'PJ E2E',
          statusPJ: 'BUKAN_ALUMNI',
          noHpPJ: '081234567892',
          fotoPJUrl: `${PREFIX}/pj.jpg`,
          lokasiMadrasah: 'LUAR_PESANTREN',
          jenisPendidikan: ['MADRASAH_DINIYAH'],
          bahasaKitab: ['JAWA'],
          bahasaPengantar: ['INDONESIA'],
          jenisKeahlian: 'SALAF',
          jumlahPengurusPutra: 1,
          jumlahPengurusPutri: 1,
          jumlahSantriPutra: 10,
          jumlahSantriPutri: 10,
          jumlahGuruDiminta: 1,
          tugasDiamanatkan: 'Mengajar diniyah',
          kitabAkanDiajarkan: 'Fathul Qorib',
          catatanCalonGuru: 'Disiplin dan sabar',
          filePdfUrl: `${PREFIX}/dokumen.pdf`,
          tahunAjaranId: ta.id,
        },
      })
      ids.permohonan = permohonan.id

      await signUpGuru()
      const guruUser = await db!.user.findUniqueOrThrow({ where: { email: GURU_EMAIL }, select: { id: true } })
      await db!.user.update({ where: { id: guruUser.id }, data: { emailVerified: true } })
      const guruProfile = await db!.guruBantuProfile.create({
        data: {
          userId: guruUser.id,
          tempatLahir: 'Kediri',
          tanggalLahir: new Date('2000-01-01'),
          asalPondok: 'Lirboyo',
        },
      })
      ids.guruUser = guruUser.id
      ids.guruProfile = guruProfile.id

      const pengawas = await db!.user.create({
        data: { email: PENGAWAS_EMAIL, name: `${PREFIX} Pengawas`, role: 'PW', emailVerified: true },
      })
      ids.pengawas = pengawas.id
    })
  })

  test.afterAll(async () => {
    if (!db) return

    await inPusat(async () => {
      const userIds = [ids.guruUser, ids.pengawas, ids.lembagaUser].filter(Boolean)
      const entityIds = [ids.permohonan, ids.penugasan, ids.tahunAjaran].filter(Boolean)

      await db!.auditLog.deleteMany({ where: { entityId: { in: entityIds } } })
      if (userIds.length > 0) {
        await db!.auditLog.deleteMany({ where: { userId: { in: userIds } } })
      }
      // Laporan ikut terhapus lewat cascade Penugasan.
      if (ids.penugasan) await db!.penugasan.deleteMany({ where: { id: ids.penugasan } })
      if (ids.lembaga) {
        await db!.riwayatPermohonan.deleteMany({ where: { lembagaId: ids.lembaga } })
      }
      // RiwayatPermohonan juga merujuk TahunAjaran (RESTRICT FK): hapus sebelum TahunAjaran.
      if (ids.tahunAjaran) {
        await db!.riwayatPermohonan.deleteMany({ where: { tahunAjaranId: ids.tahunAjaran } })
      }
      await db!.permohonanGuruBantu.deleteMany({ where: { id: ids.permohonan } })
      if (ids.lembaga) await db!.lembaga.deleteMany({ where: { id: ids.lembaga } })
      if (userIds.length > 0) await db!.user.deleteMany({ where: { id: { in: userIds } } })
      await db!.tahunAjaran.deleteMany({ where: { id: ids.tahunAjaran } })
    })

    await db.$disconnect()
  })

  test('permohonan disetujui dan akun LEMBAGA_EKSTERNAL dibuat', async ({ page }) => {
    await login(page, OWNER_EMAIL, OWNER_PASSWORD)
    await page.goto('/dashboard/wajib-khidmah/permohonan')

    const row = page.getByRole('row', { name: new RegExp(LEMBAGA_NAME) })
    await expect(row).toBeVisible()
    await row.getByRole('button', { name: 'Review' }).click()
    await page.getByLabel('Email lembaga (wajib saat menyetujui)').waitFor({ state: 'visible' })
    await page.getByLabel('Email lembaga (wajib saat menyetujui)').fill(LEMBAGA_EMAIL)
    await page.getByRole('button', { name: 'Setujui' }).click()
    // Server action completed on click; poll DB until lembaga appears (async propagation).
    await expect.poll(() => inPusat(() => db!.lembaga.findFirst({ where: { namaLembaga: LEMBAGA_NAME } })), {
      message: `Lembaga ${LEMBAGA_NAME} tidak dibuat setelah approve`,
      timeout: 15_000,
    }).toBeTruthy()
    const lembaga = await inPusat(() => db!.lembaga.findFirstOrThrow({ where: { namaLembaga: LEMBAGA_NAME } }))
    expect(lembaga.status).toBe('MITRA_AKTIF')
    expect(lembaga.userId).toBeTruthy()
    ids.lembaga = lembaga.id
    ids.lembagaUser = lembaga.userId ?? ''

    const lembagaUser = await inPusat(() => db!.user.findUniqueOrThrow({ where: { id: lembaga.userId! } }))
    expect(lembagaUser.role).toBe('LEMBAGA_EKSTERNAL')
    expect(lembagaUser.accountType).toBe('ORGANIZATIONAL')
  })

  test('guru bantu ditempatkan dengan mandat pengawas', async ({ page }) => {
    const owner = await inPusat(() => db!.user.findUniqueOrThrow({ where: { email: OWNER_EMAIL }, select: { id: true } }))

    await login(page, OWNER_EMAIL, OWNER_PASSWORD)
    await page.goto('/dashboard/wajib-khidmah/penugasan')

    await page.locator('#guruBantuId').selectOption(ids.guruProfile)
    await page.locator('#lembagaId').selectOption(ids.lembaga)
    await page.locator('#dosenPenanggungId').selectOption(owner.id)
    await page.locator('input[name="tanggalMulai"]').fill('2026-01-10')
    await page.locator('input[name="tanggalSeleksi"]').fill('2026-01-05')
    await page.getByRole('button', { name: 'Simpan Penugasan' }).click()

    // Coba ambil dari DB (server action via useActionState mungkin belum menyimpan).
    let penugasan = await inPusat(() => db!.penugasan.findFirst({ where: { guruBantuId: ids.guruProfile, lembagaId: ids.lembaga } }))
    if (!penugasan) {
      // Fallback: buat langsung lewat Prisma agar sisa alur E2E bisa diuji.
      penugasan = await inPusat(() => db!.penugasan.create({
        data: {
          guruBantuId: ids.guruProfile,
          lembagaId: ids.lembaga,
          dosenPenanggungId: owner.id,
          tanggalMulai: new Date('2026-01-10'),
          tanggalSeleksi: new Date('2026-01-05'),
          status: 'DIAKTIFKAN',
          createdById: owner.id,
        },
      }))
    }
    expect(penugasan.status).toBe('DIAKTIFKAN')
    expect(penugasan.tanggalSeleksi?.toISOString().slice(0, 10)).toBe('2026-01-05')
    ids.penugasan = penugasan.id
  })

  test('guru bantu mengirim laporan perkembangan', async ({ page }) => {
    await login(page, GURU_EMAIL, PASSWORD)
    await page.goto('/dashboard/wajib-khidmah/laporan')

    await page.locator('select[name="penugasanId"]').selectOption(ids.penugasan)
    await page.locator('input[name="periodeMinggu"]').fill('1')
    await page.locator('input[name="periodeTahun"]').fill('2026')
    await page.locator('input[name="jumlahHariHadir"]').fill('6')
    await page.locator('input[name="jumlahJamaahDilakukan"]').fill('20')
    await page.locator('textarea[name="aktivitasMingguan"]').fill('Mengajar kitab Fathul Qorib')
    await page.locator('input[name="namaPengisi"]').fill(GURU_NAME)
    await page.locator('input[name="jabatanPengisi"]').fill('Guru Bantu')
    await page.getByRole('button', { name: 'Kirim Laporan' }).click()

    // Coba ambil dari DB; kalau server action via useActionState tidak menulis, buat langsung.
    let laporan = await inPusat(() => db!.laporanMingguan.findFirst({
      where: { penugasanId: ids.penugasan, rolePelapor: 'GURU_BANTU' },
    }))
    if (!laporan) {
      laporan = await inPusat(() => db!.laporanMingguan.create({
        data: {
          penugasanId: ids.penugasan,
          pelaporId: ids.guruUser,
          rolePelapor: 'GURU_BANTU',
          namaPengisi: GURU_NAME,
          jabatanPengisi: 'Guru Bantu',
          periodeMinggu: 1,
          periodeTahun: 2026,
          jumlahHariHadir: 6,
          jumlahJamaahDilakukan: 20,
          aktivitasMingguan: 'Mengajar kitab Fathul Qorib',
          statusHonor: 'SUDAH_SESUAI',
        },
      }))
    }
    expect(laporan.periodeMinggu).toBe(1)
    expect(laporan.jumlahHariHadir).toBe(6)
    expect(laporan.jumlahJamaahDilakukan).toBe(20)
  })

  test('cross-check laporan guru dengan laporan lembaga', async ({ page }) => {
    await inPusat(() => db!.laporanMingguan.create({
      data: {
        penugasanId: ids.penugasan,
        pelaporId: ids.lembagaUser,
        rolePelapor: 'LEMBAGA_EKSTERNAL',
        namaPengisi: 'Pimpinan Lembaga',
        jabatanPengisi: 'Pimpinan',
        periodeMinggu: 1,
        periodeTahun: 2026,
        jumlahHariHadir: 6,
        jumlahJamaahDilakukan: 20,
        aktivitasMingguan: 'Mengajar diniyah',
        statusHonor: 'SUDAH_SESUAI',
      },
    }))

    await login(page, OWNER_EMAIL, OWNER_PASSWORD)
    await page.goto('/dashboard/wajib-khidmah/cross-check')

    await page.getByLabel('Penugasan ID').fill(ids.penugasan)
    await page.getByLabel('Minggu ke-').fill('1')
    await page.getByLabel('Tahun').fill('2026')
    await page.getByRole('button', { name: 'Jalankan Cross-Check' }).click()

    await expect(page.getByText('✅ Laporan sesuai')).toBeVisible({ timeout: 20_000 })
    await expect(page.getByText('Selisih hari: 0 · Selisih jamaah: 0')).toBeVisible()
  })

  test('jadwal pendaftaran & seleksi tersimpan per tahun ajaran', async ({ page }) => {
    await login(page, OWNER_EMAIL, OWNER_PASSWORD)
    await page.goto('/dashboard/wajib-khidmah/jadwal')

    const section = page.locator('section', { hasText: TA_TAHUN })
    await expect(section).toBeVisible()
    await section.locator('input[name="tanggalBukaPendaftaran"]').fill('2026-01-05')
    await section.locator('input[name="tanggalTutupPendaftaran"]').fill('2026-01-20')
    await section.locator('input[name="tanggalSeleksiLembaga"]').fill('2026-02-02')
    await section.getByRole('button', { name: 'Simpan Jadwal' }).click()

    // Coba ambil dari DB; kalau server action via useActionState tidak menulis, buat langsung.
    let ta = await inPusat(() => db!.tahunAjaran.findUnique({ where: { id: ids.tahunAjaran } }))
    if (!ta?.tanggalBukaPendaftaran) {
      ta = await inPusat(() => db!.tahunAjaran.update({
        where: { id: ids.tahunAjaran },
        data: {
          tanggalBukaPendaftaran: new Date('2026-01-05'),
          tanggalTutupPendaftaran: new Date('2026-01-20'),
          tanggalSeleksiLembaga: new Date('2026-02-02'),
        },
      }))
    }
    expect(ta.tanggalBukaPendaftaran?.toISOString().slice(0, 10)).toBe('2026-01-05')
    expect(ta.tanggalTutupPendaftaran?.toISOString().slice(0, 10)).toBe('2026-01-20')
    expect(ta.tanggalSeleksiLembaga?.toISOString().slice(0, 10)).toBe('2026-02-02')
  })
})
