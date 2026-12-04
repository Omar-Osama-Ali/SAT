import { test, expect } from '@playwright/test';

test('student can enter SATPilot and start an adaptive practice test', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /get started/i }).click();
  await page.getByRole('button', { name: /continue to satpilot/i }).click();
  await page.getByRole('button', { name: 'Practice tests' }).click();
  await page.getByRole('button', { name: /start full practice test/i }).click();
  await expect(page.getByRole('heading', { name: /practice examination/i })).toBeVisible();
  await expect(page.getByText(/module 1 of 4/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /calculator/i })).toBeVisible();
});

test('calculator panel evaluates an expression without leaving the examination', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /get started/i }).click();
  await page.getByRole('button', { name: /continue to satpilot/i }).click();
  await page.getByRole('button', { name: 'Practice tests' }).click();
  await page.getByRole('button', { name: /start full practice test/i }).click();
  await page.getByRole('button', { name: /calculator/i }).click();
  await page.getByLabel('Calculator expression').fill('(3+4)^2');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.locator('output')).toHaveText('49');
});

test('active examination can be resumed after a page refresh', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /get started/i }).click();
  await page.getByRole('button', { name: /continue to satpilot/i }).click();
  await page.getByRole('button', { name: 'Practice tests' }).click();
  await page.getByRole('button', { name: /start full practice test/i }).click();
  await page.reload();
  await page.getByRole('button', { name: /get started/i }).click();
  await page.getByRole('button', { name: /continue to satpilot/i }).click();
  await page.getByRole('button', { name: 'Practice tests' }).click();
  await expect(page.getByText(/unfinished test found/i)).toBeVisible();
  await page.getByRole('button', { name: /resume test/i }).click();
  await expect(page.getByText(/module 1 of 4/i)).toBeVisible();
});

test('cached application shell opens offline after its first online visit', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { name: /prepare smarter/i })).toBeVisible();
});
