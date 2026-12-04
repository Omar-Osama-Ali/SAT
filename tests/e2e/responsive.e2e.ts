import { test, expect } from '@playwright/test';

const viewports = [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
];

test.describe('responsive viewport smoke checks', () => {
  for (const viewport of viewports) {
    test(`${viewport.width}x${viewport.height}: renders without horizontal page overflow`, async ({ page }) => {
      await page.setViewportSize(viewport);
      const pageErrors: string[] = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      await page.goto('/');
      await expect(page.locator('body')).not.toBeEmpty();

      const dimensions = await page.evaluate(() => ({
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
      }));
      expect(dimensions.documentWidth, JSON.stringify(dimensions)).toBeLessThanOrEqual(viewport.width);
      expect(dimensions.bodyWidth, JSON.stringify(dimensions)).toBeLessThanOrEqual(viewport.width);
      expect(pageErrors).toEqual([]);

      await page.screenshot({
        path: `test-results/responsive-${viewport.width}x${viewport.height}.png`,
        fullPage: true,
      });
    });
  }
});
