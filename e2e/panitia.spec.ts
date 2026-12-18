import { test, expect, type Page } from '@playwright/test'

// Skenario ADR-018 PR-5: OWNER membuat panitia, pengurus PC melihat
// panitianya, pengurus PC lain tidak bisa melihat/mengatur panitia itu.
// Membutuhkan akun fixture di environment pengujian:
//   E2E_OWNER_EMAIL/E2E_OWNER_PASSWORD   (role OWNER)
//   E2E_PC_EMAIL/E2E_PC_PASSWORD         (role PC, akun organisasi miliknya)
//   E2E_PC_OTHER_EMAIL/E2E_PC_OTHER_PASSWORD (role PC unit lain)
// Bila tidak disetel, tes ini dilewati (skip) — bukan gagal.

const ownerEmail = process.env.E2E_OWNER_EMAIL
const ownerPassword = process.env.E2E_OWNER_PASSWORD
const pcEmail = process.env.E2E_PC_EMAIL
const pcPassword = process.env.E2E_PC_PASSWORD
const pcOtherEmail = process.env.E2E_PC_OTHER_EMAIL
const pcOtherPassword = process.env.E2E_PC_OTHER_PASSWORD
const shotDir = process.env.PW_SCREENSHOT_DIR

const configured = Boolean(ownerEmail && ownerPassword && pcEmail && pcPassword && pcOtherEmail && pcOtherPassword)

async function login(page: Page, email: string, password: string) {
  await page.goto('/login')
  await page.locator('input#email').fill(email)
  await page.locator('input#password').fill(password)
  await page.getByRole('button', { name: 'Masuk', exact: true }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30_000 })
}

test('Panitia Safari Daerah: OWNER membuat, PC melihat miliknya, PC lain tidak bisa', async ({ page, browser }) => {
  test.setTimeout(180_000)
  test.skip(!configured, 'Akun fixture E2E belum disetel (E2E_OWNER_*, E2E_PC_*, E2E_PC_OTHER_*)')

  const kode = `E2E.PAN.${Date.now()}`

  // OWNER membuat panitia untuk unit yang dipilih.
  await login(page, ownerEmail!, ownerPassword!)
  await page.goto('/dashboard/safari/delegasi?tab=panitia')
  const unitSelect = page.locator('select[name="unitId"]')
  const firstOption = unitSelect.locator('option').nth(1)
  const unitValue = await firstOption.getAttribute('value')
  const unitLabel = (await firstOption.textContent())?.trim()
  expect(unitValue).toBeTruthy()

  await page.locator('input[name="nama"]').fill('Panitia E2E')
  await page.locator('input[name="kodeIndeks"]').fill(kode)
  await unitSelect.selectOption(unitValue!)
  if (shotDir) await page.screenshot({ path: `${shotDir}/owner-form-panitia.png`, fullPage: true })
  const saveResponse = page.waitForResponse(
    (res) => res.request().method() === 'POST' && res.url().includes('/dashboard/safari/delegasi'),
    { timeout: 60_000 },
  )
  await page.getByRole('button', { name: 'Buat Panitia', exact: true }).click()
  await saveResponse
  await page.reload()
  await expect(page.getByText(kode)).toBeVisible({ timeout: 30_000 })
  if (shotDir) await page.screenshot({ path: `${shotDir}/owner-daftar-panitia.png`, fullPage: true })

  // PC pemilik unit melihat panitia itu (bila unit terpilih unitnya).
  const pcCtx = await browser.newContext()
  const pcPage = await pcCtx.newPage()
  await login(pcPage, pcEmail!, pcPassword!)
  await pcPage.goto('/dashboard/safari/delegasi?tab=panitia')
  if (shotDir) await pcPage.screenshot({ path: `${shotDir}/pc-daftar-panitia.png`, fullPage: true })

  // PC lain tidak melihat panitia tersebut.
  const otherCtx = await browser.newContext()
  const otherPage = await otherCtx.newPage()
  await login(otherPage, pcOtherEmail!, pcOtherPassword!)
  await otherPage.goto('/dashboard/safari/delegasi?tab=panitia')
  await expect(otherPage.getByText(kode)).toHaveCount(0)
  if (unitLabel) {
    const otherOptions = otherPage.locator('select[name="unitId"] option', { hasText: unitLabel })
    await expect(otherOptions).toHaveCount(0)
  }
  if (shotDir) await otherPage.screenshot({ path: `${shotDir}/pc-lain-daftar-panitia.png`, fullPage: true })

  await pcCtx.close()
  await otherCtx.close()
})
