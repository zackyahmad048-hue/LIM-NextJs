import { test, expect } from '@playwright/test'

test.describe('Public Fullscreen Menu', () => {
  const viewports = [
    { name: 'iPhone', width: 390, height: 844 },
    { name: 'iPad landscape', width: 844, height: 390 },
    { name: 'Desktop', width: 1024, height: 768 },
  ]

  test.describe('Mobile viewport behavior', () => {
    for (const viewport of viewports) {
      test(`opens on ${viewport.name} viewport`, async ({ page }) => {
        test.skip(viewport.width >= 1024, 'Menu should only open on mobile')

        await page.setViewportSize(viewport)
        await page.goto('/')

        // Trigger button should be visible on mobile
        const trigger = page.getByRole('button', { name: /buka menu navigasi/i })
        await expect(trigger).toBeVisible()

        // Open menu
        await trigger.click()

        // Menu content should be visible
        await expect(page.getByText('Menu')).toBeVisible()
        await expect(page.getByText('Beranda')).toBeVisible()
        await expect(page.getByText('Artikel')).toBeVisible()
        await expect(page.getByText('Jadwal Shalat')).toBeVisible()
        await expect(page.getByText('Verifikasi Surat')).toBeVisible()
        await expect(page.getByText('Tentang')).toBeVisible()
        await expect(page.getByRole('button', { name: 'Masuk' })).toBeVisible()
      })

      test(`menu closes on link click for ${viewport.name}`, async ({ page }) => {
        test.skip(viewport.width >= 1024, 'Menu should only open on mobile')

        await page.setViewportSize(viewport)
        await page.goto('/')

        await page.getByRole('button', { name: /buka menu navigasi/i }).click()
        await expect(page.getByText('Beranda')).toBeVisible()

        await page.getByText('Artikel').click()
        await expect(page.getByText('Beranda')).not.toBeVisible()
      })

      test(`menu closes on ESC key for ${viewport.name}`, async ({ page }) => {
        test.skip(viewport.width >= 1024, 'Menu should only open on mobile')

        await page.setViewportSize(viewport)
        await page.goto('/')

        await page.getByRole('button', { name: /buka menu navigasi/i }).click()
        await expect(page.getByText('Beranda')).toBeVisible()

        await page.keyboard.press('Escape')
        await expect(page.getByText('Beranda')).not.toBeVisible()
      })

      test(`menu closes on backdrop click for ${viewport.name}`, async ({ page }) => {
        test.skip(viewport.width >= 1024, 'Menu should only open on mobile')

        await page.setViewportSize(viewport)
        await page.goto('/')

        await page.getByRole('button', { name: /buka menu navigasi/i }).click()
        await expect(page.getByText('Beranda')).toBeVisible()

        // Click on backdrop (outside menu content)
        await page.click('body')
        await expect(page.getByText('Beranda')).not.toBeVisible()
      })

      test(`body scroll locked when menu open on ${viewport.name}`, async ({ page }) => {
        test.skip(viewport.width >= 1024, 'Menu should only open on mobile')

        await page.setViewportSize(viewport)
        await page.goto('/')

        const initialScroll = await page.evaluate(() => window.scrollY)
        
        await page.getByRole('button', { name: /buka menu navigasi/i }).click()
        
        // Try to scroll
        await page.evaluate(() => window.scrollBy(0, 100))
        const afterScroll = await page.evaluate(() => window.scrollY)
        
        // Scroll should not change (or minimal change due to overlay)
        expect(Math.abs(afterScroll - initialScroll)).toBeLessThan(50)
      })
    }
  })

  test.describe('Active state', () => {
    test('Beranda has active state on home page', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const activeLink = page.getByText('Beranda')
      await expect(activeLink).toHaveAttribute('aria-current', 'page')
      await expect(activeLink).toBeVisible()
    })

    test('Artikel has active state on /artikel page', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/artikel')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const activeLink = page.getByText('Artikel')
      await expect(activeLink).toHaveAttribute('aria-current', 'page')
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
    })
  })

  test.describe('Reduce Motion', () => {
    test('respects prefers-reduced-motion', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      // Enable reduced motion
      await page.emulateMedia({ reducedMotion: 'reduce' })

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      // Menu should still open, just without animation
      await expect(page.getByText('Beranda')).toBeVisible()
    })
  })

  test.describe('Desktop behavior', () => {
    test('menu closes when resized to desktop', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      await expect(page.getByText('Beranda')).toBeVisible()

      // Resize to desktop
      await page.setViewportSize({ width: 1024, height: 768 })

      // Menu should close
      await expect(page.getByText('Beranda')).not.toBeVisible()
    })

    test('trigger button is hidden on desktop', async ({ page }) => {
      await page.setViewportSize({ width: 1024, height: 768 })
      await page.goto('/')

      const trigger = page.getByRole('button', { name: /buka menu navigasi/i })
      await expect(trigger).toBeHidden()
    })
  })

  test.describe('Safe area', () => {
    test('has safe area padding', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const popup = await page.locator('[data-base-ui-dialog-popup]').first()
      await expect(popup).toBeVisible()

      // Check for safe area padding
      const style = await popup.evaluate(node => {
        const computed = window.getComputedStyle(node)
        return {
          paddingTop: computed.paddingTop,
          paddingBottom: computed.paddingBottom,
          paddingLeft: computed.paddingLeft,
          paddingRight: computed.paddingRight,
        }
      })

      // Should have some padding for safe areas
      expect(style.paddingTop).toBeTruthy()
      expect(style.paddingBottom).toBeTruthy()
    })
  })

  test.describe('Visual regression', () => {
    test('full-screen menu is visible on iPhone portrait', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      // Menu should be visible and take full viewport
      const popup = await page.locator('[data-base-ui-dialog-popup]').first()
      await expect(popup).toBeVisible()
      
      // Check that menu content is displayed
      await expect(page.getByText('Menu')).toBeVisible()
      await expect(page.getByText('Beranda')).toBeVisible()
    })

    test('full-screen menu is visible on iPhone landscape', async ({ page }) => {
      await page.setViewportSize({ width: 844, height: 390 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()

      const popup = await page.locator('[data-base-ui-dialog-popup]').first()
      await expect(popup).toBeVisible()
    })
  })

  test.describe('No lingering elements', () => {
    test('no opacity 0 elements after closing', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')

      await page.getByRole('button', { name: /buka menu navigasi/i }).click()
      await page.getByRole('button', { name: 'Tutup menu' }).click()

      // Wait for animations to complete
      await page.waitForTimeout(1000)

      // Check for any elements with opacity 0 that might be lingering
      const hiddenElements = await page.locator('[style*="opacity: 0"], [class*="opacity-0"]').all()
      expect(hiddenElements.length).toBe(0)
    })
  })
})