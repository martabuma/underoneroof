import { expect, test } from '@playwright/test'

test('landing renders every seeded section', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
  for (const id of ['about', 'included', 'villa', 'week', 'community', 'da-nang', 'area', 'faq', 'contact']) {
    await expect(page.locator(`section#${id}`)).toHaveCount(1)
  }
})

test('admin login is reachable', async ({ page }) => {
  await page.goto('/admin')
  await expect(page.locator('input[type="email"], input[name="email"]').first()).toBeVisible()
})
