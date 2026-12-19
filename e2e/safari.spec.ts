import { expect, test, type Page } from '@playwright/test'
import {
  bersihkanFixtureRun,
  cariUserByEmail,
  dbTersedia,
  hapusAkunSementara,
  hapusLaporanPeriode,
  hapusJurnalPada,
  lepasTautanPengguna,
  pastikanDelegasi,
  pastikanPanitia,
} from './safari-db'

// E2E Safari (ADR-019 PR-6c-2; standar issue #45): satu file per domain,
// fixture DB dengan prefix unik per run, cleanup di afterAll.
// Spec yang menulis DB hanya jalan bila E2E_ALLOW_DB_WRITE=1 dan DATABASE_URL
// menunjuk branch uji (bukan koneksi production di .env lokal).

const PERIODE_LAPORAN = '2099H'
// Tanggal 2026-02-20 berada dalam rentang jurnal Ramadhan 1447 H dan sudah lewat,
// sehingga lolos validasi tanggal (tidak boleh di masa depan).
const TANGGAL_JURNAL = '2026-02-20'

/** Id committee fixture run ini (dipilih di form laporan/akun panitia). */
let committeeFixtureId = ''

async function login(page: Page, email: string, password: string) {
  await page.goto('/login')
  await page.locator('input#email').fill(email)
  await page.locator('input#password').fill(password)
  await page.getByRole('button', { name: 'Masuk', exact: true }).click()
  await page.waitForURL(/\/dashboard/, { timeout: 30_000 }).catch(() => {})
  if (!page.url().includes('/dashboard')) test.skip(true, `Login ${email} gagal (cek env E2E_*)`)
}

async function pilihPanitia(page: Page, committeeId: string) {
  const panitiaSelect = page.locator('select[name="panitiaSafariDaerahId"]')
  const opsi = panitiaSelect.locator(`option[value="${committeeId}"]`)
  if ((await opsi.count()) === 0) test.skip(true, 'Committee fixture tidak ada di daftar')
  await panitiaSelect.selectOption(committeeId)
}

test.afterAll(async () => {
  if (!dbTersedia()) return
  await bersihkanFixtureRun(PERIODE_LAPORAN)
})

test.describe('Safari Ramadan (main)', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })
  // Dev server (Turbopack) lambat pada compile pertama.
  test.setTimeout(120_000)

  const ownerEmail = process.env.E2E_OWNER_EMAIL ?? 'owner@lim.or.id'
  const ownerPassword = process.env.E2E_OWNER_PASSWORD ?? 'owner123'

  // Butuh login -> butuh DB (session). Tanpa DB (mis. job CI e2e-smoke) spec di-skip.
  test.skip(!dbTersedia(), 'Butuh DB uji: E2E_ALLOW_DB_WRITE=1 + DATABASE_URL branch uji')

  test.beforeEach(async ({ page }) => {
    await login(page, ownerEmail, ownerPassword)
  })

  test('redirect fresh ke safari kanonis', async ({ page }) => {
    await page.goto('/dashboard/fresh/jurnal')
    await expect(page).toHaveURL(/\/dashboard\/safari\/jurnal/, { timeout: 30_000 })

    await page.goto('/dashboard/fresh/laporan')
    await expect(page).toHaveURL(/\/dashboard\/safari\/?$/, { timeout: 30_000 })
  })

  test('halaman jurnal main bisa dibuka, laporan5 redirect', async ({ page }) => {
    await page.goto('/dashboard/safari/jurnal')
    await expect(page.getByRole('heading', { name: /Jurnal Harian/i })).toBeVisible({ timeout: 30_000 })

    await page.goto('/dashboard/safari/laporan5')
    await expect(page).toHaveURL(/\/dashboard\/safari\/laporan\?jenis=V$/, { timeout: 30_000 })
  })

  test('form delegasi memakai teks titik, bukan select ID', async ({ page }) => {
    await page.goto('/dashboard/safari/delegasi')
    await expect(page.getByRole('heading', { name: 'Tambah Delegasi + Akun Baru' })).toBeVisible({ timeout: 30_000 })
    await expect(page.locator('input[name="titikMukim"]').first()).toBeAttached()
    await expect(page.locator('input[name="titikDakwah"]').first()).toBeAttached()
    await expect(page.locator('select[name="titikMukimId"]')).toHaveCount(0)
    await expect(page.locator('input[name="email"]').first()).toBeAttached()
  })

  test('halaman sidak terbuka dengan form dan select delegasi', async ({ page }) => {
    // Navigasi pertama memicu kompilasi Turbopack di dev server dingin.
    test.setTimeout(300_000)
    await page.goto('/dashboard/safari/delegasi?tab=sidak')
    await expect(page.getByRole('heading', { name: 'Tambah Laporan Sidak' })).toBeVisible({ timeout: 30_000 })
    await expect(page.locator('select[name="delegasiId"]')).toBeAttached()
    await expect(page.locator('input[name="delegasiId"]')).toHaveCount(0)
  })
})

test.describe('Safari Laporan (OWNER)', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })
  // Dev server (Turbopack) lambat pada compile pertama.
  test.setTimeout(120_000)
  test.describe.configure({ mode: 'serial' })

  const ownerEmail = process.env.E2E_OWNER_EMAIL ?? 'owner@lim.or.id'
  const ownerPassword = process.env.E2E_OWNER_PASSWORD ?? 'owner123'

  test.skip(!dbTersedia(), 'Butuh DB uji: E2E_ALLOW_DB_WRITE=1 + DATABASE_URL branch uji')

  test.beforeEach(async ({ page }) => {
    await hapusLaporanPeriode(PERIODE_LAPORAN)
    committeeFixtureId = (await pastikanPanitia()).id

    page.on('dialog', (dialog) => dialog.accept())
    await login(page, ownerEmail, ownerPassword)
  })

  test('draft → kirim → tombol Ubah hilang → hapus terkirim butuh alasan ≥ 10 karakter', async ({ page }) => {
    await page.goto('/dashboard/safari/laporan?jenis=I')
    await expect(page.getByRole('heading', { name: 'Safari Ramadan: Laporan' })).toBeVisible()

    // Pengelola wajib memilih panitia fixture (agar cleanup hanya menyentuh baris fixture).
    await pilihPanitia(page, committeeFixtureId)

    await page.locator('input[name="periode"]').fill(PERIODE_LAPORAN)
    await page.locator('input[name="jumlahDelegasiWajib"]').fill('10')
    await page.locator('input[name="jumlahDelegasiNonWajib"]').fill('5')
    await page.locator('input[name="jumlahDelegasiQodlo"]').fill('2')
    await page.locator('input[name="teknisPemberangkatan"]').fill('Teknis pemberangkatan lancar')
    await page.locator('input[name="lokasiSafariDakwah"]').fill('Masjid Al-Ikhlas')
    await page.locator('input[name="titikDakwah"]').fill('Titik dakwah 1')
    await page.locator('input[name="titikMukim"]').fill('Titik mukim 1')
    await page.locator('input[name="mckDanFasilitas"]').fill('MCK memadai')

    await page.getByRole('button', { name: 'Simpan Draft' }).click()
    await expect(page.getByText('Berhasil disimpan.')).toBeVisible({ timeout: 20_000 })

    const baris = page.locator('tr', { hasText: PERIODE_LAPORAN })
    await expect(baris).toBeVisible({ timeout: 20_000 })
    await expect(baris.getByRole('cell', { name: 'Draft', exact: true })).toBeVisible()

    // Kirim laporan.
    await baris.getByRole('button', { name: 'Kirim' }).click()
    await expect(baris.getByRole('cell', { name: 'Terkirim', exact: true })).toBeVisible({ timeout: 20_000 })
    await expect(baris.getByRole('link', { name: 'Ubah' })).toHaveCount(0)

    // Alasan < 10 karakter ditahan validasi browser: baris tetap terkirim.
    await baris.locator('input[name="alasan"]').fill('salah')
    await baris.getByRole('button', { name: 'Hapus Terkirim' }).click()
    await expect(baris.getByRole('cell', { name: 'Terkirim', exact: true })).toBeVisible()

    // Alasan >= 10 karakter: laporan terhapus.
    await baris.locator('input[name="alasan"]').fill('salah kirim periode laporan')
    await baris.getByRole('button', { name: 'Hapus Terkirim' }).click()
    await expect(page.locator('tr', { hasText: PERIODE_LAPORAN })).toHaveCount(0, { timeout: 20_000 })
  })
})

test.describe('Safari Jurnal (Delegasi & Pengelola)', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })
  // Dev server (Turbopack) lambat pada compile pertama.
  test.setTimeout(120_000)
  test.describe.configure({ mode: 'serial' })

  const delegasiEmail = process.env.E2E_DELEGASI_EMAIL
  const delegasiPassword = process.env.E2E_DELEGASI_PASSWORD
  const ownerEmail = process.env.E2E_OWNER_EMAIL
  const ownerPassword = process.env.E2E_OWNER_PASSWORD

  const configured = Boolean(delegasiEmail && delegasiPassword && ownerEmail && ownerPassword)

  test.skip(!configured || !dbTersedia(), 'Butuh DB uji + akun fixture (E2E_DELEGASI_*, E2E_OWNER_*)')

  test('delegasi: jurnal TPQ terkirim, tanggal sama ditolak, tombol Perbaiki tidak ada', async ({ page }) => {
    // Bersihkan jurnal lama pada tanggal yang sama agar spec bisa dijalankan ulang.
    const user = await cariUserByEmail(delegasiEmail!)
    if (!user) throw new Error(`User ${delegasiEmail} tidak ada di DB`)
    await pastikanDelegasi(user.id)
    await hapusJurnalPada(user.id, TANGGAL_JURNAL)

    // Form jurnal (rancangan Owner 17 Des 2026): Kendala + Catatan wajib diisi.
    async function isiFormJurnal(jumlahSantri: string, pelajaran: string) {
      await page.locator('input[name="tanggal"]').fill(TANGGAL_JURNAL)
      await page.locator('input[name="mengajarTpqDilaksanakan"]').check()
      await page.locator('input[name="jumlahSantriTpq"]').fill(jumlahSantri)
      await page.locator('textarea[name="pelajaranTpq"]').fill(pelajaran)
      await page.locator('textarea[name="kendalaCatatan"]').fill('-')
      await page.locator('textarea[name="catatanUmum"]').fill('Catatan harian E2E')
    }

    await login(page, delegasiEmail!, delegasiPassword!)
    await page.goto('/dashboard/safari/jurnal')
    await expect(page.getByRole('heading', { name: 'Safari Ramadan: Jurnal Harian' })).toBeVisible()

    await isiFormJurnal('15', 'Hafalan juz 30')
    await page.getByRole('button', { name: 'Kirim Jurnal' }).click()
    await expect(page.getByText('Berhasil disimpan.')).toBeVisible({ timeout: 20_000 })

    // Jurnal kedua pada tanggal sama -> CONFLICT.
    await isiFormJurnal('20', 'Hafalan juz 29')
    await page.getByRole('button', { name: 'Kirim Jurnal' }).click()
    await expect(page.getByText('Jurnal tanggal ini sudah terkirim')).toBeVisible({ timeout: 20_000 })

    // Delegasi tidak boleh memperbaiki jurnal.
    await expect(page.getByRole('link', { name: 'Perbaiki' })).toHaveCount(0)
  })

  test('pengelola: tabel isian + roster jurnal tampil dan sel roster membuka jurnal', async ({ page }) => {
    await login(page, ownerEmail!, ownerPassword!)

    // Tab daftar isian: tabel + filter tanggal pada URL (query GET).
    await page.goto('/dashboard/safari/jurnal?tab=senarai')
    await expect(page.getByRole('heading', { name: /Isian Jurnal/i })).toBeVisible({ timeout: 30_000 })
    await page.locator('input[name="dari"]').fill(TANGGAL_JURNAL)
    await page.locator('input[name="sampai"]').fill(TANGGAL_JURNAL)
    await page.getByRole('button', { name: 'Filter' }).click()
    await expect(page).toHaveURL(/dari=2026-02-20/)
    // Filter tidak boleh melontarkan pengguna keluar dari tabnya.
    await expect(page).toHaveURL(/tab=senarai/)

    // Tab roster: sel "Sudah" membuka detail jurnal.
    await page.goto('/dashboard/safari/jurnal?tab=roster')
    await expect(page.getByRole('heading', { name: /Roster Pengisian Jurnal/i })).toBeVisible()
    const sudah = page.getByRole('link', { name: 'Sudah' }).first()
    if ((await sudah.count()) === 0) test.skip(true, 'Belum ada jurnal terisi di DB (butuh fixture)')
    await sudah.click()
    await expect(page.getByRole('heading', { name: /^Jurnal / })).toBeVisible({ timeout: 20_000 })
  })

  test('pengelola: dapat membuka form perbaiki jurnal', async ({ page }) => {
    await login(page, ownerEmail!, ownerPassword!)
    await page.goto('/dashboard/safari/jurnal?tab=senarai')
    await expect(page.getByRole('heading', { name: 'Safari Ramadan: Jurnal Harian' })).toBeVisible()

    const editLink = page.getByRole('link', { name: 'Perbaiki' }).first()
    if ((await editLink.count()) === 0) test.skip(true, 'Belum ada jurnal di DB (butuh fixture)')
    // Link Perbaiki membawa filter + tab, tidak hanya id; tanpa itu daftar reset
    // ke halaman 1 dan baris yang diklik bisa tidak ada di halaman itu.
    await expect(editLink).toHaveAttribute('href', /tab=senarai/)
    await editLink.click()
    await expect(page.getByRole('button', { name: 'Simpan Perbaikan' })).toBeVisible({ timeout: 20_000 })
    await expect(page).toHaveURL(/edit=/)
  })
})

test.describe('Safari Navigasi (Delegasi)', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })
  // Dev server (Turbopack) lambat pada compile pertama.
  test.setTimeout(120_000)

  const delegasiEmail = process.env.E2E_DELEGASI_EMAIL
  const delegasiPassword = process.env.E2E_DELEGASI_PASSWORD

  // Hanya baca: tidak menulis DB, jadi tidak butuh E2E_ALLOW_DB_WRITE.
  test.skip(!Boolean(delegasiEmail && delegasiPassword), 'Butuh akun fixture (E2E_DELEGASI_*)')

  // PR-2 menampilkan menu Laporan untuk DELEGASI. ADR-019 sudah memberi mereka
  // hak baca laporan panitianya (dijaga policy SELECT + verify-rls.ts), jadi menu
  // ini tidak boleh berakhir sebagai menu mati.
  test('menu Laporan tampil dan halannya terbuka untuk delegasi', async ({ page }) => {
    await login(page, delegasiEmail!, delegasiPassword!)

    await expect(page.getByRole('link', { name: 'Laporan', exact: true }).first()).toBeVisible()
    // Sidak sudah jadi tab di hub dan tidak terbuka untuk delegasi, jadi tidak ada menunya.
    await expect(page.getByRole('link', { name: 'Sidak', exact: true })).toHaveCount(0)

    await page.goto('/dashboard/safari/laporan?jenis=I')
    await expect(page.getByRole('heading', { name: 'Safari Ramadan: Laporan' })).toBeVisible()
    await expect(page.getByText('Role Anda tidak memiliki akses ke modul ini.')).toHaveCount(0)

    // Delegasi hanya membaca laporan panitianya: tidak ada form isian.
    await expect(page.locator('input[name="periode"]')).toHaveCount(0)
  })

  // Tab jurnal (PR-2b): beranda delegasi ada di tab Isi, dan tab riwayatnya
  // tidak menjanjikan "semua" karena RLS membatasi ke baris miliknya.
  test('beranda delegasi ada di tab Isi dan tab riwayatnya bernama "Riwayat saya"', async ({ page }) => {
    await login(page, delegasiEmail!, delegasiPassword!)
    await page.goto('/dashboard/safari/jurnal')
    await expect(page.getByRole('heading', { name: 'Tambah Jurnal' })).toBeVisible({ timeout: 30_000 })
    await expect(page.getByRole('link', { name: 'Riwayat saya' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Semua jurnal' })).toHaveCount(0)
  })
})

test.describe('Safari Akun Panitia', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })
  // Dev server (Turbopack) lambat pada compile pertama.
  test.setTimeout(120_000)
  test.describe.configure({ mode: 'serial' })

  const ownerEmail = process.env.E2E_OWNER_EMAIL
  const ownerPassword = process.env.E2E_OWNER_PASSWORD
  const adminEmail = process.env.E2E_ADMIN_EMAIL
  const adminPassword = process.env.E2E_ADMIN_PASSWORD
  const absEmail = process.env.E2E_ABS_EMAIL
  const absPassword = process.env.E2E_ABS_PASSWORD
  const panitiaUserId = process.env.E2E_PANITIA_USER_ID

  const configured = Boolean(
    ownerEmail && ownerPassword && adminEmail && adminPassword && absEmail && absPassword && panitiaUserId,
  )

  test.skip(!configured || !dbTersedia(), 'Butuh DB uji + fixture akun (E2E_OWNER_*, E2E_ADMIN_*, E2E_ABS_*, E2E_PANITIA_USER_ID)')

  test.beforeEach(async () => {
    committeeFixtureId = (await pastikanPanitia()).id
    // Starting clean: akun panitia harus belum tertaut ke committee fixture.
    const user = await cariUserByEmail(process.env.E2E_PANITIA_EMAIL ?? '')
    if (user) await lepasTautanPengguna(user.id)
    else await lepasTautanPengguna(panitiaUserId!)
  })

  test('OWNER bisa tautkan & lepas akun panitia', async ({ page }) => {
    page.on('dialog', (dialog) => dialog.accept())
    await login(page, ownerEmail!, ownerPassword!)
    await page.goto('/dashboard/safari/delegasi?tab=akun-panitia')
    await expect(page.getByRole('heading', { name: 'Akun Panitia Safari' })).toBeVisible()

    await pilihPanitia(page, committeeFixtureId)
    await page.locator('input[name="userId"][required]').fill(panitiaUserId!)
    await page.getByRole('button', { name: 'Tautkan' }).click()
    await expect(page.getByText('Berhasil disimpan.')).toBeVisible({ timeout: 20_000 })

    const baris = page.locator('tr', { hasText: panitiaUserId! })
    await expect(baris).toBeVisible({ timeout: 10_000 })
    await baris.getByRole('button', { name: 'Lepas' }).click()
    await expect(page.locator('tr', { hasText: panitiaUserId! })).toHaveCount(0, { timeout: 20_000 })
  })

  test('ADMIN_SEKRETARIAT bisa tautkan & lepas akun panitia', async ({ page }) => {
    page.on('dialog', (dialog) => dialog.accept())
    await login(page, adminEmail!, adminPassword!)
    await page.goto('/dashboard/safari/delegasi?tab=akun-panitia')
    await expect(page.getByRole('heading', { name: 'Akun Panitia Safari' })).toBeVisible()

    await pilihPanitia(page, committeeFixtureId)
    await page.locator('input[name="userId"][required]').fill(panitiaUserId!)
    await page.getByRole('button', { name: 'Tautkan' }).click()
    await expect(page.getByText('Berhasil disimpan.')).toBeVisible({ timeout: 20_000 })

    const baris = page.locator('tr', { hasText: panitiaUserId! })
    await baris.getByRole('button', { name: 'Lepas' }).click()
    await expect(page.locator('tr', { hasText: panitiaUserId! })).toHaveCount(0, { timeout: 20_000 })
  })

  test('ADMIN_BIDANG_SAFARI tidak dapat mengelola tautan akun panitia', async ({ page }) => {
    await login(page, absEmail!, absPassword!)
    await page.goto('/dashboard/safari/delegasi?tab=akun-panitia')
    await expect(page.getByText('Tidak ada akses')).toBeVisible({ timeout: 20_000 })
  })
})

test.describe('Safari Wajib Ganti Sandi (ADR-019)', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })
  test.setTimeout(180_000)

  const ownerEmail = process.env.E2E_OWNER_EMAIL ?? 'owner@lim.or.id'
  const ownerPassword = process.env.E2E_OWNER_PASSWORD ?? 'owner123'
  const emailAkun = `e2e-sandi-${Date.now().toString(36)}@lim.or.id`
  const namaDelegasi = `e2e-safari-${Date.now().toString(36)} Reset Sandi`

  test.skip(!dbTersedia(), 'Butuh DB uji: E2E_ALLOW_DB_WRITE=1 + DATABASE_URL branch uji')

  test.afterAll(async () => {
    if (!dbTersedia()) return
    await hapusAkunSementara(emailAkun)
    await bersihkanFixtureRun()
  })

  test('akun delegasi baru diarahkan ke ganti sandi, lalu bisa login dengan sandi baru', async ({ page }) => {
    await hapusAkunSementara(emailAkun)
    const committeeId = (await pastikanPanitia()).id
    await login(page, ownerEmail, ownerPassword)

    await page.goto('/dashboard/safari/delegasi')
    // Form pertama = form akun+delegasi; form lama (akun sudah ada) punya nama field sama.
    const formAkun = page.locator('form').first()
    await formAkun.locator('input[name="email"]').fill(emailAkun)
    await formAkun.locator('input[name="namaLengkap"]').fill(namaDelegasi)
    await formAkun.locator('input[name="noHp"]').fill('0812e2e0001')
    await formAkun.locator('input[name="asalDaerah"]').fill('Sidoarjo')
    await formAkun.locator('select[name="jenisPondok"]').selectOption('INDUK')
    await formAkun.locator('input[name="himpunanPelajar"]').fill('Himpunan Pelajar E2E')
    await formAkun.locator('input[name="kamar"]').fill('A12')
    await formAkun.locator('select[name="kelas"]').selectOption("Ma'had Aly Semester IV")
    await formAkun.locator('input[name="titikMukim"]').fill('Rumah Pak RT E2E')
    await formAkun.locator('input[name="titikDakwah"]').fill('Masjid Jami E2E')
    await formAkun.locator('input[name="namaMediator"]').fill('Bapak Hendra E2E')
    await formAkun.locator('input[name="dusun"]').fill('Dusun 1')
    await formAkun.locator('input[name="rtRw"]').fill('RT 02 / RW 05')
    // Alamat berjenjang: pakai input teks manual supaya tidak bergantung API wilayah.
    if ((await formAkun.locator('input[name="kabupatenKota"]').count()) === 0) {
      await formAkun.getByRole('button', { name: 'Isi manual' }).click()
    }
    await formAkun.locator('input[name="kabupatenKota"]').fill('Kota Surabaya')
    await formAkun.locator('input[name="kecamatan"]').fill('Wonokromo')
    await formAkun.locator('input[name="desaKelurahan"]').fill('Dukuh Pakis')
    await formAkun.locator('select[name="panitiaSafariDaerahId"]').selectOption(committeeId)
    await page.getByRole('button', { name: 'Buat Akun Delegasi' }).click()
    const kodeSandi = page.locator('code').first()
    await expect(kodeSandi).toBeVisible({ timeout: 30_000 })
    const sandiSementara = (await kodeSandi.textContent()) ?? ''

    // Login sebagai akun delegasi baru: dipaksa ke halaman ganti sandi.
    await page.context().clearCookies()
    await login(page, emailAkun, sandiSementara)
    await expect(page).toHaveURL(/\/dashboard\/ganti-sandi/, { timeout: 30_000 })

    // Ganti sandi -> flag mati -> dashboard bisa dibuka.
    const sandiBaru = 'SandiBaruE2e123!'
    await page.locator('input[name="sandiLama"]').fill(sandiSementara)
    await page.locator('input[name="sandiBaru"]').fill(sandiBaru)
    await page.locator('input[name="konfirmasi"]').fill(sandiBaru)
    await page.getByRole('button', { name: 'Ganti Kata Sandi' }).click()
    await expect(page.getByText('Berhasil disimpan.')).toBeVisible({ timeout: 30_000 })

    await page.goto('/dashboard')
    await expect(page).not.toHaveURL(/ganti-sandi/, { timeout: 30_000 })
  })
})
