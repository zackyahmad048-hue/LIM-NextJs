import { expect, test } from '@playwright/test'

// E2E Safari (model main, ADR-018 PR-6). Butuh akun fixture OWNER.
// Dilewati bila env tidak disetel.

test.describe('Safari Ramadan (main)', () => {
  test.use({ baseURL: process.env.PW_BASE_URL || 'http://localhost:3000' })

  test.beforeEach(async ({ page }) => {
    const ownerEmail = process.env.E2E_OWNER_EMAIL ?? 'owner@lim.or.id'
    const ownerPassword = process.env.E2E_OWNER_PASSWORD ?? 'owner123'
    await page.goto('/login')
    await page.locator('input#email').fill(ownerEmail)
    await page.locator('input#password').fill(ownerPassword)
    await page.getByRole('button', { name: 'Masuk', exact: true }).click()
    await page.waitForURL(/\/dashboard/, { timeout: 30_000 }).catch(() => {})
    if (!page.url().includes('/dashboard')) test.skip(true, 'Login OWNER gagal (cek env E2E_OWNER_*)')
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
    await expect(page).toHaveURL(/\/dashboard\/safari\/?$/, { timeout: 30_000 })
  })
})
