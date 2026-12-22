import { expect, test, type Page } from '@playwright/test'

// Audit P1 (20 baris): StickyActionBar tidak boleh menutupi input terakhir pada
// iPhone/Android, baik tanpa fokus maupun saat keyboard virtual terbuka.
test.use({ ignoreHTTPSErrors: true })

async function login(page: Page) {
  const email = process.env.E2E_OWNER_EMAIL ?? ''
  const password = process.env.E2E_OWNER_PASSWORD ?? ''
  if (!email || !password) test.skip(true, 'Butuh E2E_OWNER_EMAIL / E2E_OWNER_PASSWORD')
  await page.goto('/login')
  await page.locator('input#email').fill(email)
  await page.locator('input#password').fill(password)
  await page.getByRole('button', { name: 'Masuk', exact: true }).click()
  await page.waitForURL(/\/dashboard/, { timeout: 30_000 }).catch(() => {})
  if (!page.url().includes('/dashboard')) test.skip(true, 'Login OWNER gagal (cek env E2E_*)')
}

test('input terakhir form dengan StickyActionBar tetap dapat disentuh (iPhone/Android)', async ({ page }) => {
  await login(page)
  await page.goto('/dashboard/safari/laporan')
  await expect(page.locator('[data-slot="sticky-action-bar"]')).toBeVisible({ timeout: 30_000 })

  const lastInput = page.locator('form input').last()
  await lastInput.scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)

  const hitTest = async () =>
    lastInput.evaluate((el) => {
      const r = el.getBoundingClientRect()
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
      return {
        hit: top === el || el.contains(top) || top?.contains(el) === true,
        barBottom: document.querySelector('[data-slot="sticky-action-bar"]')?.getBoundingClientRect().bottom ?? 0,
        inputBottom: r.bottom,
        scrollPadding: getComputedStyle(document.documentElement).scrollPaddingBottom,
      }
    })

  const tanpaFokus = await hitTest()
  expect(tanpaFokus.hit, 'input terakhir tertutup StickyActionBar tanpa fokus').toBe(true)

  await lastInput.focus()
  await page.waitForTimeout(200)
  const denganFokus = await hitTest()
  expect(denganFokus.hit, 'input terakhir tertutup StickyActionBar saat fokus').toBe(true)

  // Simulasi keyboard virtual (visualViewport menyusut) hanya di viewport mobile.
  const viewport = page.viewportSize()
  if (viewport && viewport.width < 768) {
    const keyboard = await lastInput.evaluate((el) => {
      const vv = window.visualViewport
      if (!vv) return null
      Object.defineProperty(vv, 'height', { configurable: true, value: Math.max(200, vv.height - 420) })
      vv.dispatchEvent(new Event('resize'))
      el.focus()
      return parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom)
    })
    expect(keyboard, 'scroll-padding-bottom tidak mengikuti visualViewport saat keyboard terbuka').toBeGreaterThan(420)
    await page.waitForTimeout(200)
    expect((await hitTest()).hit, 'input fokus tertutup saat keyboard virtual terbuka').toBe(true)
  }
})
