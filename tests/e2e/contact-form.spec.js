import { test, expect } from '@playwright/test'

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Scroll to contact section
    await page.click('a[href="#contact"]')
    await page.waitForSelector('#contact')
  })

  test('should display all form fields', async ({ page }) => {
    await expect(page.getByLabel(/first name/i)).toBeVisible()
    await expect(page.getByLabel(/last name/i)).toBeVisible()
    await expect(page.getByLabel(/email/i)).toBeVisible()
    await expect(page.getByLabel(/message/i)).toBeVisible()
    await expect(page.getByRole('button', { name: /send message/i })).toBeVisible()
  })

  test('should validate required fields', async ({ page }) => {
    const submitButton = page.getByRole('button', { name: /send message/i })
    await submitButton.click()

    // Should show validation errors
    await expect(page.getByText(/first name must be at least 2 characters/i)).toBeVisible()
    await expect(page.getByText(/last name must be at least 2 characters/i)).toBeVisible()
    await expect(page.getByText(/please enter a valid email address/i)).toBeVisible()
  })

  test('should validate email format', async ({ page }) => {
    const emailInput = page.getByLabel(/email/i)
    await emailInput.fill('invalid-email')

    const submitButton = page.getByRole('button', { name: /send message/i })
    await submitButton.click()

    await expect(page.getByText(/please enter a valid email address/i)).toBeVisible()
  })

  test('should submit form with valid data', async ({ page }) => {
    // Fill out the form
    await page.getByLabel(/first name/i).fill('John')
    await page.getByLabel(/last name/i).fill('Doe')
    await page.getByLabel(/email/i).fill('john@example.com')
    await page.getByLabel(/message/i).fill('This is a test message for the contact form.')

    // Intercept the API call
    await page.route('/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, message: 'Message sent successfully' }),
      })
    })

    const submitButton = page.getByRole('button', { name: /send message/i })
    await submitButton.click()

    // Should show loading state
    await expect(page.getByText(/sending.../i)).toBeVisible()

    // Should show success message after submission
    await expect(page.getByText(/thank you! your message has been sent successfully/i)).toBeVisible({ timeout: 5000 })
  })

  test('should handle form submission errors', async ({ page }) => {
    // Fill out the form
    await page.getByLabel(/first name/i).fill('John')
    await page.getByLabel(/last name/i).fill('Doe')
    await page.getByLabel(/email/i).fill('john@example.com')
    await page.getByLabel(/message/i).fill('This is a test message for the contact form.')

    // Intercept the API call with error
    await page.route('/api/contact', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal server error' }),
      })
    })

    const submitButton = page.getByRole('button', { name: /send message/i })
    await submitButton.click()

    // Should show error message
    await expect(page.getByText(/sorry, there was an error sending your message/i)).toBeVisible({ timeout: 5000 })
  })

  test('should be accessible via keyboard navigation', async ({ page }) => {
    // Tab through form fields
    await page.keyboard.press('Tab')
    await expect(page.getByLabel(/first name/i)).toBeFocused()

    await page.keyboard.press('Tab')
    await expect(page.getByLabel(/last name/i)).toBeFocused()

    await page.keyboard.press('Tab')
    await expect(page.getByLabel(/email/i)).toBeFocused()

    await page.keyboard.press('Tab')
    await expect(page.getByLabel(/message/i)).toBeFocused()
  })
})

