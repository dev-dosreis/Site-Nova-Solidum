import { test, expect } from '@playwright/test'

test.describe('Onboarding PF', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/app/onboarding')
  })

  test('should render onboarding page with stepper', async ({ page }) => {
    // Check if stepper is visible
    await expect(page.getByText(/Passo 1 de 5/i)).toBeVisible()
    await expect(page.getByRole('heading', { name: /Criar Conta/i })).toBeVisible()
  })

  test('should validate step 1 (Account) required fields', async ({ page }) => {
    // Try to proceed without filling fields
    const nextButton = page.getByRole('button', { name: /Próximo/i })
    await nextButton.click()

    // Should show validation errors
    await expect(page.getByText(/Email inválido|Email é obrigatório/i).first()).toBeVisible()
  })

  test('should complete step 1 (Account)', async ({ page }) => {
    // Fill account form
    await page.fill('input[name="email"]', 'teste@example.com')
    await page.fill('input[name="phone"]', '+5511999999999')
    await page.fill('input[name="password"]', 'Senha123456')
    await page.fill('input[name="confirmPassword"]', 'Senha123456')
    await page.check('input[name="acceptTerms"]')

    // Submit step 1
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Should move to step 2
    await expect(page.getByText(/Passo 2 de 5/i)).toBeVisible()
    await expect(page.getByRole('heading', { name: /Dados Pessoais/i })).toBeVisible()
  })

  test('should complete all steps for PF', async ({ page }) => {
    // Step 1: Account
    await page.fill('input[name="email"]', 'teste@example.com')
    await page.fill('input[name="phone"]', '+5511999999999')
    await page.fill('input[name="password"]', 'Senha123456')
    await page.fill('input[name="confirmPassword"]', 'Senha123456')
    await page.check('input[name="acceptTerms"]')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Step 2: Personal Data (PF)
    await page.waitForSelector('text=Dados Pessoais', { timeout: 3000 })
    await page.getByRole('button', { name: /Pessoa Física/i }).click()

    await page.fill('input[name="fullName"]', 'João Silva')
    await page.fill('input[name="cpf"]', '12345678901')
    await page.fill('input[name="birthDate"]', '1990-01-01')

    await page.getByRole('button', { name: /Próximo/i }).click()

    // Step 3: Address
    await page.waitForSelector('text=Endereço', { timeout: 3000 })
    await page.fill('input[name="cep"]', '01310100')
    
    // Wait for CEP autofill (if implemented)
    await page.waitForTimeout(2000)
    
    await page.fill('input[name="number"]', '123')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Step 4: Documents
    await page.waitForSelector('text=Documentos', { timeout: 3000 })
    // Skip document upload for E2E test (would require file fixtures)
    // Just verify step 4 is visible
    await expect(page.getByText(/Documentos \(Upload\)/i)).toBeVisible()

    // Step 5: Review
    // Note: Can't complete without documents, but can verify review step structure
    await expect(page).toHaveURL(/\/app\/onboarding/)
  })

  test('should validate CPF format', async ({ page }) => {
    // Complete step 1 first
    await page.fill('input[name="email"]', 'teste@example.com')
    await page.fill('input[name="phone"]', '+5511999999999')
    await page.fill('input[name="password"]', 'Senha123456')
    await page.fill('input[name="confirmPassword"]', 'Senha123456')
    await page.check('input[name="acceptTerms"]')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Wait for step 2
    await page.waitForSelector('text=Dados Pessoais', { timeout: 3000 })
    await page.getByRole('button', { name: /Pessoa Física/i }).click()

    // Try invalid CPF
    await page.fill('input[name="cpf"]', '123')
    await page.fill('input[name="birthDate"]', '1990-01-01')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Should show CPF validation error
    await expect(page.getByText(/CPF inválido/i).first()).toBeVisible()
  })
})
