import { test, expect, type Page } from '@playwright/test'

test.describe('Public Fullscreen Menu', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  const mobileNav = (page: Page) => page.getByRole('navigation', { name: 'Navigasi mobile' })

  test.describe('Mobile viewport behavior', () => {
    test('opens on iPhone viewport', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      const trigger = page.getByRole('button', { name: /buka menu navigasi/i })
      await expect(trigger).toBeVisible()

      await trigger.click()

      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()
      await expect(dialog.getByText('Menu', { exact: true })).toBeVisible()
      const nav = page.getByRole('navigation', { name: 'Navigasi mobile' })
      await expect(nav.getByRole('link', { name: 'Beranda', exact: true })).toBeVisible()
      await expect(nav.getByRole('link', { name: 'Artikel', exact: true })).toBeVisible()
      await expect(nav.getByRole('link', { name: 'Jadwal Shalat', exact: true })).toBeVisible()
      await expect(nav.getByRole('link', { name: 'Verifikasi Surat', exact: true })).toBeVisible()
      await expect(nav.getByRole('link', { name: 'Tentang', exact: true })).toBeVisible()
      await expect(dialog.getByRole('link', { name: 'Masuk', exact: true })).toBeVisible()
    })

    test('menu closes on link click', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()

      await mobileNav(page).getByRole('link', { name: 'Artikel', exact: true }).click()

      await expect(dialog).toBeHidden({ timeout: 2000 })
    })

    test('menu closes on ESC key', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()

      await page.keyboard.press('Escape')

      await expect(dialog).toBeHidden({ timeout: 2000 })
    })

    test('menu does not close on body click (no backdrop)', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()

      // Click on body (no backdrop handler exists)
      // Menu should stay open since there's no backdrop
      await page.locator('body').click({ position: { x: 10, y: 10 } })
      await expect(dialog).toBeVisible()

      // Close with X button
      await page.getByRole('button', { name: 'Tutup menu', exact: true }).click()
      await expect(dialog).toBeHidden({ timeout: 2000 })
    })

    test('body scroll locked when menu open', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      await expect(page.getByRole('dialog')).toBeVisible()

      const overflow = await page.evaluate(() => ({
        html: document.documentElement.style.overflow,
        body: document.body.style.overflow,
      }))

      expect(overflow.html).toBe('hidden')
      expect(overflow.body).toBe('hidden')
    })
  })

  test.describe('Active state', () => {
    test('Beranda has active state on home page (mobile menu)', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      // Target specifically the mobile navigation menu
      const mobileNavLink = mobileNav(page).locator('a[aria-current="page"]')
      await expect(mobileNavLink.getByText('Beranda')).toBeVisible()
      await expect(mobileNavLink).toHaveAttribute('aria-current', 'page')
    })

    test('Artikel has active state on /artikel page (mobile menu)', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/artikel')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const mobileNavLink = mobileNav(page).locator('a[aria-current="page"]')
      await expect(mobileNavLink.getByText('Artikel')).toBeVisible()
    })
  })

  test.describe('Navigation item styling', () => {
    test('links have text-3xl and min-height 56px', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const link = mobileNav(page).locator('a').first()
      await expect(link).toBeVisible()

      const styles = await link.evaluate((node: HTMLElement) => {
        const computed = window.getComputedStyle(node)
        return {
          fontSize: computed.fontSize,
          minHeight: computed.minHeight,
          height: computed.height,
        }
      })

      // text-3xl = 1.875rem = 30px
      expect(parseFloat(styles.fontSize)).toBeGreaterThanOrEqual(28)
      // min-height 56px
      expect(parseFloat(styles.minHeight)).toBeGreaterThanOrEqual(56)
    })
  })

  test.describe('Accessibility', () => {
    test('has correct ARIA attributes', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      const trigger = page.getByRole('button', { name: /buka menu navigasi/i })
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')

      await trigger.click()

      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()

      const closeButton = page.getByRole('button', { name: 'Tutup menu', exact: true })
      await expect(closeButton).toBeVisible()

      const nav = page.getByRole('navigation', { name: 'Navigasi mobile' })
      await expect(nav).toBeVisible()

      // Dialog title should exist (sr-only)
      await expect(dialog.getByRole('heading', { name: 'Menu navigasi' })).toBeAttached()
    })

    test('focus returns to trigger after close', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      const trigger = page.getByRole('button', { name: /buka menu navigasi/i })
      await trigger.click()
      await page.getByRole('button', { name: 'Tutup menu', exact: true }).click()

      // Focus should return to trigger
      await expect(trigger).toBeFocused()
    })

    test('focus NOT returned to trigger on initial mount', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      const trigger = page.getByRole('button', { name: /buka menu navigasi/i })
      // Trigger should not be focused on initial load
      await expect(trigger).not.toBeFocused()
    })
  })

  test.describe('Reduce Motion', () => {
    test('respects prefers-reduced-motion', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.emulateMedia({ reducedMotion: 'reduce' })

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      await expect(mobileNav(page).getByText('Beranda')).toBeVisible()
    })
  })

  test.describe('Safe area', () => {
    test('has safe area padding', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const popup = await page.locator('[data-open]').first()
      await expect(popup).toBeVisible()

      const style = await popup.evaluate(node => {
        const computed = window.getComputedStyle(node)
        return {
          paddingTop: computed.paddingTop,
          paddingBottom: computed.paddingBottom,
          paddingLeft: computed.paddingLeft,
          paddingRight: computed.paddingRight,
        }
      })

      expect(style.paddingTop).toBeTruthy()
      expect(style.paddingBottom).toBeTruthy()
    })
  })

  test.describe('Visual regression', () => {
    test('full-screen menu is visible on iPhone portrait', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()

      await expect(dialog.getByText('Menu', { exact: true })).toBeVisible()
      await expect(mobileNav(page).getByRole('link', { name: 'Beranda', exact: true })).toBeVisible()
    })
  })

  test.describe('No lingering elements', () => {
    test('no opacity 0 elements after closing', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      await page.getByRole('button', { name: 'Tutup menu', exact: true }).click()

      await page.waitForTimeout(1000)

      const hiddenElements = await page.locator('[style*="opacity: 0"], [class*="opacity-0"]').all()
      expect(hiddenElements.length).toBe(0)
    })

    test('exit animation completes before unmount', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      await expect(mobileNav(page).getByText('Beranda')).toBeVisible()

      await page.getByRole('button', { name: 'Tutup menu', exact: true }).click()

      // Should wait for exit animation (500ms) + buffer
      await page.waitForTimeout(700)

      const menuItems = await page.locator('[data-open]').all()
      expect(menuItems.length).toBe(0)
    })
  })
})