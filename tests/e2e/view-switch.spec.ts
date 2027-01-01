import { test, expect } from '@playwright/test';

test.describe('Explain 3D-Only Stage & Rapid Explain/Notes Tab Switching Stability', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('thefirstsemester.onboarded.v1', '1'));
  });

  test('Explain contains zero 2D diagrams and rapid Explain/Notes switching stays stable at 1280x720', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    // Explain shows persistent 3D canvas and zero 2D diagram viewer / 2D button
    const canvas = page.locator('#cv');
    await expect(canvas).toBeVisible();
    await expect(page.locator('#tools button:has-text("2D")')).toHaveCount(0);
    await expect(page.locator('#tab-content [data-testid="topic-2d-diagram"]')).toHaveCount(0);
    await expect(page.locator('#stage .dg-themed')).toHaveCount(0);

    const explainBtn = page.locator('#tabs button[role="tab"]:has-text("Explain")');
    const notesBtn = page.locator('#tabs button[role="tab"]:has-text("Notes")');

    for (let i = 0; i < 6; i++) {
      await notesBtn.click();
      await page.waitForTimeout(50);
      await explainBtn.click();
      await page.waitForTimeout(50);
    }

    await expect(canvas).toBeVisible();
    await notesBtn.click();
    await expect(page.locator('[data-testid="notes-2d-diagram-0"] canvas')).toBeVisible();
    await expect(page.locator('[data-testid="animated-2d-diagram"]')).toHaveCount(0);

    expect(consoleErrors).toEqual([]);
  });

  test('mobile 390px Explain stays strictly 3D-only without horizontal scroll', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?subject=phy&unit=2&view=2d&step=1');

    const canvas = page.locator('#cv');
    await expect(canvas).toBeVisible();
    await expect(page.locator('#tools button:has-text("2D")')).toHaveCount(0);
    await expect(page.locator('#stage .dg-themed')).toHaveCount(0);

    const capTitle = page.locator('#cap h2');
    await expect(capTitle).toBeVisible();

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);

    expect(consoleErrors).toEqual([]);
  });
});
