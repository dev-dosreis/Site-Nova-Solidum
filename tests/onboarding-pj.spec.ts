import { test, expect } from '@playwright/test'

test.describe('Onboarding PJ', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/app/onboarding')
  })

  test('should complete step 1 and switch to PJ in step 2', async ({ page }) => {
    // Step 1: Account
    await page.fill('input[name="email"]', 'empresa@example.com')
    await page.fill('input[name="phone"]', '+5511999999999')
    await page.fill('input[name="password"]', 'Senha123456')
    await page.fill('input[name="confirmPassword"]', 'Senha123456')
    await page.check('input[name="acceptTerms"]')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Step 2: Select PJ
    await page.waitForSelector('text=Dados Pessoais', { timeout: 3000 })
    await page.getByRole('button', { name: /Pessoa Jurídica/i }).click()

    // Verify PJ form fields are visible
    await expect(page.getByLabel(/Razão Social/i)).toBeVisible()
    await expect(page.getByLabel(/CNPJ/i)).toBeVisible()
    await expect(page.getByLabel(/Nome Fantasia/i)).toBeVisible()
  })

  test('should validate CNPJ format for PJ', async ({ page }) => {
    // Complete step 1
    await page.fill('input[name="email"]', 'empresa@example.com')
    await page.fill('input[name="phone"]', '+5511999999999')
    await page.fill('input[name="password"]', 'Senha123456')
    await page.fill('input[name="confirmPassword"]', 'Senha123456')
    await page.check('input[name="acceptTerms"]')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Step 2: Select PJ and fill form
    await page.waitForSelector('text=Dados Pessoais', { timeout: 3000 })
    await page.getByRole('button', { name: /Pessoa Jurídica/i }).click()

    await page.fill('input[name="companyName"]', 'Empresa Teste LTDA')
    await page.fill('input[name="tradeName"]', 'Teste LTDA')
    await page.fill('input[name="cnpj"]', '123') // Invalid CNPJ
    await page.fill('input[name="foundationDate"]', '2020-01-01')
    await page.fill('input[name="mainCNAE"]', '1234-5/67')

    await page.getByRole('button', { name: /Próximo/i }).click()

    // Should show CNPJ validation error
    await expect(page.getByText(/CNPJ inválido/i).first()).toBeVisible()
  })

  test('should show admin fields for PJ', async ({ page }) => {
    // Complete step 1
    await page.fill('input[name="email"]', 'empresa@example.com')
    await page.fill('input[name="phone"]', '+5511999999999')
    await page.fill('input[name="password"]', 'Senha123456')
    await page.fill('input[name="confirmPassword"]', 'Senha123456')
    await page.check('input[name="acceptTerms"]')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Step 2: Select PJ
    await page.waitForSelector('text=Dados Pessoais', { timeout: 3000 })
    await page.getByRole('button', { name: /Pessoa Jurídica/i }).click()

    // Scroll to admin section
    await page.locator('text=Administrador/Representante Legal').scrollIntoViewIfNeeded()

    // Verify admin fields are visible
    await expect(page.getByLabel(/Nome Completo.*Administrador/i)).toBeVisible()
    await expect(page.getByLabel(/CPF.*Administrador/i)).toBeVisible()
    await expect(page.getByLabel(/Email.*Administrador/i)).toBeVisible()
    await expect(page.getByLabel(/Telefone.*Administrador/i)).toBeVisible()
  })
})
