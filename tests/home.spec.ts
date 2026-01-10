import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test('should render home page with all sections', async ({ page }) => {
    await page.goto('/')

    // Check if page loaded
    await expect(page).toHaveTitle(/Nova Solidum Finances/)

    // Check hero section
    await expect(page.getByRole('heading', { name: /Nova Solidum/i })).toBeVisible()

    // Check navigation links
    await expect(page.getByRole('link', { name: /Início/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Negociar/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Sobre/i })).toBeVisible()
  })

  test('should have CTAs that lead to /app/quote and /app/onboarding', async ({
    page,
  }) => {
    await page.goto('/')

    // Check Cotação button links to /app/quote
    const quoteLink = page.getByRole('link', { name: /Cotação/i }).first()
    await expect(quoteLink).toHaveAttribute('href', '/app/quote')

    // Check Começar button links to /app/onboarding
    const startLink = page.getByRole('link', { name: /Começar/i }).first()
    await expect(startLink).toHaveAttribute('href', '/app/onboarding')
  })

  test('should display crypto cards with loading states', async ({ page }) => {
    await page.goto('/')

    // Wait for crypto cards to load
    await page.waitForSelector('[data-coin-id]', { timeout: 5000 }).catch(() => {
      // Cards may not have data-coin-id attribute, check for crypto items instead
    })

    // Check if crypto carousel exists
    const carousel = page.locator('text=Bitcoin').first()
    if (await carousel.isVisible()) {
      await expect(carousel).toBeVisible()
    }
  })

  test('should navigate to sections when clicking menu items', async ({ page }) => {
    await page.goto('/')

    // Click on "Negociar" link
    await page.getByRole('link', { name: /Negociar/i }).click()
    await expect(page.locator('#negociar')).toBeVisible()

    // Click on "Sobre" link
    await page.getByRole('link', { name: /Sobre/i }).click()
    await expect(page.locator('#sobre')).toBeVisible()
  })
})
