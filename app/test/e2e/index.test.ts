import { test, expect } from '@playwright/test'

test('renders the home page', async ({ page }) =>
{
	await page.goto('/')
	await expect(page).toHaveTitle('Bienvenue | Fluff Event Help')
	await expect(
		page.getByText("Bienvenue sur le site d'aide de Fluff Event.", { exact: true }).first(),
	).toBeVisible()
});

test('renders the English home page', async ({ page }) =>
{
	await page.goto('/en/')
	await expect(page).toHaveTitle('Welcome | Fluff Event Help')
	await expect(
		page.getByText('Welcome to Fluff Event help website.', { exact: true }).first(),
	).toBeVisible()
});

test('switches locale from the language select', async ({ page }) =>
{
	await page.goto('/')
	await page.locator('starlight-lang-select select').first().selectOption({ label: 'English' })
	await expect(page).toHaveURL(/\/en\/$/)
	await expect(page).toHaveTitle('Welcome | Fluff Event Help')
});

test('shows the 404 page for unknown routes', async ({ page }) =>
{
	const response = await page.goto('/does-not-exist')
	expect(response?.status()).toBe(404)
});
