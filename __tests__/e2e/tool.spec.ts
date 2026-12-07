import { test, expect } from '@playwright/test';

test.beforeEach(({ page }) => {
  page.on('pageerror', (error) => {
    throw error;
  });
});

test('tool loads with correct title', async ({ page }) => {
  await page.goto('/');
  const title = await page.title();
  expect(title).toContain('Slug Generator');
});

test('canvas and toolbar roles are present', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('toolbar').first()).toBeVisible();
  await expect(page.getByRole('application', { name: 'Slug generator canvas' })).toBeVisible();
});

test('typing input updates the slug preview', async ({ page }) => {
  await page.goto('/');
  const input = page.locator('#slug-input');
  await expect(input).toBeVisible();
  await input.fill('Hello World');
  const preview = page.locator('[data-testid="slug-preview"]');
  await expect(preview).toContainText('hello-world');
});
