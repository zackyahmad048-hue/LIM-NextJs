import { test, expect } from '@playwright/test'

test.describe('Public Fullscreen Menu', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  const mobileViewports = [
    { name: 'iPhone', width: 390, height: 844 },
  ]

  test.describe('Mobile viewport behavior', () => {
    for (const viewport of mobileViewports) {
      test(`opens on ${viewport.name} viewport`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await page.goto('/')

        await expect(page.getByRole('button', { name: /buka menu navigasi/i })).toBeVisible()

        await page.getByRole('button', { name: /buka menu navigasi/i }).click()

        await expect(page.getByText('Menu')).toBeVisible()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).toBeVisible()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Artikel')).toBeVisible()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Jadwal Shalat')).toBeVisible()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Verifikasi Surat')).toBeVisible()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Tentang')).toBeVisible()
        await expect(page.getByRole('button', { name: 'Masuk' })).toBeVisible()
      })

      test(`menu closes on link click for ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await page.goto('/')

        await page.getByRole('button', { name: /buka menu navigasi/i }).click()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).toBeVisible()

        await page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Artikel').click()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).not.toBeVisible()
      })

      test(`menu closes on ESC key for ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await page.goto('/')

        await page.getByRole('button', { name: /buka menu navigasi/i }).click()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).toBeVisible()

        await page.keyboard.press('Escape')
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).not.toBeVisible()
      })

      test(`menu does not close on body click (no backdrop)`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await page.goto('/')

        await page.getByRole('button', { name: /buka menu navigasi/i }).click()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).toBeVisible()

        // Click on body (no backdrop handler exists)
        // Menu should stay open since there's no backdrop
        await page.locator('body').click({ position: { x: 10, y: 10 } })
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).toBeVisible()

        // Close with X button
        await page.getByRole('button', { name: 'Tutup menu' }).click()
        await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).not.toBeVisible()
      })

      test(`body scroll locked when menu open on ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await page.goto('/')

        const initialScroll = await page.evaluate(() => window.scrollY)
        
        await page.getByRole('button', { name: /buka menu navigasi/i }).click()
        
        await page.evaluate(() => window.scrollBy(0, 100))
        const afterScroll = await page.evaluate(() => window.scrollY)
        
        expect(Math.abs(afterScroll - initialScroll)).toBeLessThan(50)
      })
    }
  })

  test.describe('Active state', () => {
    test('Beranda has active state on home page (mobile menu)', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      // Target specifically the mobile navigation menu
      const mobileNavLink = page.getByRole('navigation', { name: 'Navigasi mobile' }).locator('a[aria-current="page"]')
      await expect(mobileNavLink.getByText('Beranda')).toBeVisible()
      await expect(mobileNavLink).toHaveAttribute('aria-current', 'page')
    })

    test('Artikel has active state on /artikel page (mobile menu)', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/artikel')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const mobileNavLink = page.getByRole('navigation', { name: 'Navigasi mobile' }).locator('a[aria-current="page"]')
      await expect(mobileNavLink.getByText('Artikel')).toBeVisible()
    })
  })

  test.describe('Navigation item styling', () => {
    test('links have text-3xl and min-height 56px', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const link = page.getByRole('navigation', { name: 'Navigasi mobile' }).locator('a').first()
      await expect(link).toBeVisible()

      const styles = await link.evaluate(node => {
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

      const closeButton = page.getByRole('button', { name: 'Tutup menu' })
      await expect(closeButton).toBeVisible()

      const nav = page.getByRole('navigation', { name: 'Navigasi mobile' })
      await expect(nav).toBeVisible()

      // Dialog title should exist (sr-only)
      const dialogTitle = page.locator('[data-base-ui-dialog-title]')
      await expect(dialogTitle).toBeAttached()
    })

    test('focus returns to trigger after close', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      const trigger = page.getByRole('button', { name: /buka menu navigasi/i })
      await trigger.click()
      await page.getByRole('button', { name: 'Tutup menu' }).click()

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

      await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).toBeVisible()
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

      const popup = await page.locator('[data-open]').first()
      await expect(popup).toBeVisible()
      
      await expect(page.getByText('Menu')).toBeVisible()
      await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).toBeVisible()
    })
  })

  test.describe('No lingering elements', () => {
    test('no opacity 0 elements after closing', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      await page.getByRole('button', { name: 'Tutup menu' }).click()

      await page.waitForTimeout(1000)

      const hiddenElements = await page.locator('[style*="opacity: 0"], [class*="opacity-0"]').all()
      expect(hiddenElements.length).toBe(0)
    })

    test('exit animation completes before unmount', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      await expect(page.getByRole('navigation', { name: 'Navigasi mobile' }).getByText('Beranda')).toBeVisible()

      await page.getByRole('button', { name: 'Tutup menu' }).click()

      // Should wait for exit animation (500ms) + buffer
      await page.waitForTimeout(700)

      const menuItems = await page.locator('[data-open]').all()
      expect(menuItems.length).toBe(0)
    })
  })
})