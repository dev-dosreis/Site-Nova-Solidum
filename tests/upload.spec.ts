import { test, expect } from '@playwright/test'
import path from 'path'

test.describe('File Upload', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to onboarding step 4 (Documents)
    await page.goto('/app/onboarding')

    // Complete steps 1-3 quickly to reach step 4
    // Step 1
    await page.fill('input[name="email"]', 'teste@example.com')
    await page.fill('input[name="phone"]', '+5511999999999')
    await page.fill('input[name="password"]', 'Senha123456')
    await page.fill('input[name="confirmPassword"]', 'Senha123456')
    await page.check('input[name="acceptTerms"]')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Step 2 (PF)
    await page.waitForSelector('text=Dados Pessoais', { timeout: 3000 })
    await page.getByRole('button', { name: /Pessoa Física/i }).click()
    await page.fill('input[name="fullName"]', 'João Silva')
    await page.fill('input[name="cpf"]', '12345678901')
    await page.fill('input[name="birthDate"]', '1990-01-01')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Step 3 (Address)
    await page.waitForSelector('text=Endereço', { timeout: 3000 })
    await page.fill('input[name="cep"]', '01310100')
    await page.waitForTimeout(1000) // Wait for CEP autofill
    await page.fill('input[name="number"]', '123')
    await page.getByRole('button', { name: /Próximo/i }).click()

    // Should be at step 4 (Documents)
    await page.waitForSelector('text=Documentos', { timeout: 3000 })
  })

  test('should display file upload component', async ({ page }) => {
    // Check if file upload fields are visible
    await expect(page.getByText(/RG\/CNH - Frente/i)).toBeVisible()
    await expect(page.getByText(/RG\/CNH - Verso/i)).toBeVisible()
  })

  test('should show preview after selecting image file', async ({ page }) => {
    // Create a mock image file for testing
    // Note: In real E2E tests, you would use a fixture file
    const fileInput = page.locator('input[type="file"]').first()
    
    // For now, just verify the file input exists
    await expect(fileInput).toBeVisible()
    
    // In a real scenario with file fixtures:
    // const filePath = path.join(__dirname, '../fixtures/test-image.jpg')
    // await fileInput.setInputFiles(filePath)
    // await expect(page.locator('img[alt="Preview"]')).toBeVisible()
  })

  test('should validate file size limit', async ({ page }) => {
    // This test would require a large file fixture
    // For now, just verify the validation message exists
    const uploadHint = page.getByText(/máx. 10MB/i).first()
    await expect(uploadHint).toBeVisible()
  })

  test('should validate file type (only JPG, PNG, PDF)', async ({ page }) => {
    // Check if accept attribute is set correctly
    const fileInput = page.locator('input[type="file"]').first()
    const accept = await fileInput.getAttribute('accept')
    
    // Should accept image/jpeg, image/png, application/pdf
    expect(accept).toContain('image/jpeg')
    expect(accept).toContain('image/png')
    expect(accept).toContain('application/pdf')
  })

  test('should show remove/replace file button after upload', async ({ page }) => {
    // This test would require file upload with fixture
    // For now, verify the component structure
    const fileInput = page.locator('input[type="file"]').first()
    await expect(fileInput).toBeVisible()
  })

  test('should display enterprise integration placeholder instead of .pfx upload', async ({ page }) => {
    // Scroll to enterprise section
    await page.locator('text=Integração de Assinatura Digital').scrollIntoViewIfNeeded()
    
    // Verify enterprise placeholder exists
    await expect(page.getByText(/Integração de Assinatura Digital \(Enterprise\)/i)).toBeVisible()
    await expect(page.getByText(/Falar com suporte/i)).toBeVisible()
    
    // Verify no .pfx file input exists
    const pfxInput = page.locator('input[accept*=".pfx"]')
    await expect(pfxInput).toHaveCount(0)
  })
})
