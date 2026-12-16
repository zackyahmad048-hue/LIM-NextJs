import { test, expect, type Page } from '@playwright/test'
import { dbTersedia, cariUserByEmail, lepasTautanPengguna } from './safari-db'

// E2E Safari Akun Panitia: OWNER/ADMIN_SEKRETARIAT bisa tautkan & lepas akun,
// ADMIN_BIDANG_SAFARI tidak boleh.
// Butuh: DB dev/lokal + akuncommittee (E2E_PANITIA_USER_ID) dan akun pengelola.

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

  async function login(page: Page, email: string, password: string) {
    await page.goto('/login')
    await page.locator('input#email').fill(email)
    await page.locator('input#password').fill(password)
    await page.getByRole('button', { name: 'Masuk', exact: true }).click()
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 30_000 })
  }

  async function pilihPanitia(page: Page) {
    const panitiaSelect = page.locator('select[name="panitiaSafariDaerahId"]')
    const opsi = panitiaSelect.locator('option')
    if ((await opsi.count()) < 2) test.skip(true, 'Belum ada panitia di DB (butuh fixture)')
    const nilai = await opsi.nth(1).getAttribute('value')
    await panitiaSelect.selectOption(nilai!)
  }

  test.skip(!configured || !dbTersedia(), 'Butuh DB dev + fixture akun (E2E_OWNER_*, E2E_ADMIN_*, E2E_ABS_*, E2E_PANITIA_USER_ID)')

  test.beforeEach(async () => {
    // Starting clean: akun panitia harus belum tertaut.
    const user = await cariUserByEmail(process.env.E2E_PANITIA_EMAIL ?? '')
    if (user) await lepasTautanPengguna(user.id)
    else await lepasTautanPengguna(panitiaUserId!)
  })

  test('OWNER bisa tautkan & lepas akun panitia', async ({ page }) => {
    page.on('dialog', (dialog) => dialog.accept())
    await login(page, ownerEmail!, ownerPassword!)
    await page.goto('/dashboard/safari/akun-panitia')
    await expect(page.getByRole('heading', { name: 'Akun Panitia Safari' })).toBeVisible()

    await pilihPanitia(page)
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
    await page.goto('/dashboard/safari/akun-panitia')
    await expect(page.getByRole('heading', { name: 'Akun Panitia Safari' })).toBeVisible()

    await pilihPanitia(page)
    await page.locator('input[name="userId"][required]').fill(panitiaUserId!)
    await page.getByRole('button', { name: 'Tautkan' }).click()
    await expect(page.getByText('Berhasil disimpan.')).toBeVisible({ timeout: 20_000 })

    const baris = page.locator('tr', { hasText: panitiaUserId! })
    await baris.getByRole('button', { name: 'Lepas' }).click()
    await expect(page.locator('tr', { hasText: panitiaUserId! })).toHaveCount(0, { timeout: 20_000 })
  })

  test('ADMIN_BIDANG_SAFARI tidak dapat mengelola tautan akun panitia', async ({ page }) => {
    await login(page, absEmail!, absPassword!)
    await page.goto('/dashboard/safari/akun-panitia')
    await expect(page.getByText('Tidak ada akses')).toBeVisible({ timeout: 20_000 })
  })
})
