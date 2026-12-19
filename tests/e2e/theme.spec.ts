import { test, expect } from '@playwright/test';

test.describe('Direct Winter Control, React Bits Apply/Remove Animations & Snowfall', () => {
  test('removes mode selector everywhere and switches cleanly with no-flash reload persistence', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper');

    // Mode radio group should no longer exist anywhere
    await expect(page.locator('[role="radiogroup"][aria-label="Theme"]')).toHaveCount(0);
    await page.locator('button:has-text("Tools")').click();
    await expect(page.locator('[role="radiogroup"][aria-label="Theme"]')).toHaveCount(0);
    await page.keyboard.press('Escape');

    // Open Winter look popover and apply via "Switch the look on"
    await page.getByTestId('winter-popover-toggle').click();
    const popover = page.getByRole('region', { name: 'Winter look controls' });
    await expect(popover).toBeVisible();
    await expect(popover.locator('button:has-text("Auto")')).toHaveCount(0);
    await expect(popover.locator('button:has-text("Paper")')).toHaveCount(0);
    await popover.locator('button:has-text("Switch the look on")').click();

    // Verify apply animation transitions to Winter and updates meta theme-color
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter', { timeout: 2500 });
    const metaThemeWinter = await page.locator('meta[name="theme-color"]').getAttribute('content');
    expect(metaThemeWinter).toBe('#eef3f7');

    // Persist across reload without flash on first paint
    const stored = await page.evaluate(() => localStorage.getItem('thefirstsemester.theme.v1'));
    expect(stored).toBe('winter');

    await page.addInitScript(() => {
      const w = window as unknown as { __preHydrationTheme?: string | null };
      w.__preHydrationTheme = null;
      const capture = () => {
        if (document.documentElement) {
          const val = document.documentElement.getAttribute('data-theme');
          if (val && w.__preHydrationTheme === null) {
            w.__preHydrationTheme = val;
          }
        }
      };
      document.addEventListener('readystatechange', capture);
      document.addEventListener('DOMContentLoaded', capture);
    });

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');
    const firstPaintTheme = await page.evaluate(
      () => (window as unknown as { __preHydrationTheme?: string | null }).__preHydrationTheme
    );
    expect(firstPaintTheme).toBe('winter');
    expect(errors).toEqual([]);
  });

  test('3D canvas updates palette cleanly without remounting and tolerates rapid transitions', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    await page.waitForFunction(() => (window as unknown as { __3dCanvasReady?: boolean }).__3dCanvasReady === true);

    const mountBefore = await page.evaluate(
      () => (window as unknown as { __3dCanvasMountCount?: number }).__3dCanvasMountCount
    );
    expect(mountBefore).toBe(1);

    const readCornerPixel = () =>
      page.evaluate(() => {
        const cv = document.getElementById('cv') as HTMLCanvasElement | null;
        if (!cv) return null;
        const ctx = cv.getContext('2d');
        if (!ctx) return null;
        const d = ctx.getImageData(2, 2, 1, 1).data;
        return [d[0], d[1], d[2]];
      });

    await expect.poll(readCornerPixel).toEqual([246, 240, 225]); // #f6f0e1

    // Toggle directly to Winter
    await page.getByTestId('winter-direct-btn').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter', { timeout: 2500 });
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

    await expect.poll(readCornerPixel).toEqual([238, 243, 247]); // #eef3f7

    // Toggle rapidly back and forth cleanly (zero canvas remount, zero errors)
    const directBtn = page.getByTestId('winter-direct-btn');
    for (let i = 0; i < 6; i++) {
      await directBtn.click();
    }

    const mountFinal = await page.evaluate(
      () => (window as unknown as { __3dCanvasMountCount?: number }).__3dCanvasMountCount
    );
    expect(mountFinal).toBe(1);
    expect(errors).toEqual([]);
  });

  test('plays PixelTransition + Frost Apply animation, Snowfall shower slider, and Warm Paper Remove animation', async ({ page }) => {
    await page.goto('/');

    // Off by default
    const snowCanvas = page.getByTestId('snowfall-canvas');
    await expect(snowCanvas).toHaveCount(0);
    const runningOff = await page.evaluate(
      () => (window as unknown as { __snowLoopRunning?: boolean }).__snowLoopRunning
    );
    expect(runningOff).toBe(false);

    // Click direct button -> Apply animation (freezing + shattering with direction="apply")
    const directBtn = page.getByTestId('winter-direct-btn');
    await directBtn.click();

    const overlay = page.getByTestId('winter-transition-overlay');
    await expect(overlay).toHaveAttribute('data-direction', 'apply');
    await expect(overlay).toHaveAttribute('data-phase', 'freezing');
    await expect(overlay).toHaveAttribute('data-phase', 'shattering', { timeout: 1500 });
    await expect(overlay).toHaveCount(0, { timeout: 2500 });

    // Winter applied & snowfall running
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');
    await expect(snowCanvas).toHaveCount(1);
    await page.waitForTimeout(150);
    const framesWhileOn = await page.evaluate(
      () => (window as unknown as { __snowFrameCount?: number }).__snowFrameCount || 0
    );
    expect(framesWhileOn).toBeGreaterThan(0);

    // Open popover, check slider helper text & toggle off
    await page.getByTestId('winter-popover-toggle').click();
    const slider = page.locator('#winter-snowfall-slider');
    await expect(slider).toBeVisible();
    await expect(page.locator('text=Below Full it snows in showers')).toBeVisible();

    await page.locator('button:has-text("Switch the look off")').click();
    await expect(overlay).toHaveAttribute('data-direction', 'remove');
    await expect(overlay).toHaveAttribute('data-phase', 'freezing');
    await expect(overlay).toHaveAttribute('data-phase', 'shattering', { timeout: 1500 });
    await expect(overlay).toHaveCount(0, { timeout: 2500 });

    // Back to Paper, snowfall stopped cleanly
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper');
    await expect(snowCanvas).toHaveCount(0);
    const stoppedCount = await page.evaluate(
      () => (window as unknown as { __snowFrameCount?: number }).__snowFrameCount || 0
    );
    await page.waitForTimeout(180);
    const afterWaitCount = await page.evaluate(
      () => (window as unknown as { __snowFrameCount?: number }).__snowFrameCount || 0
    );
    expect(afterWaitCount).toBe(stoppedCount);

    // Reduced motion disables slider cleanly
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.getByTestId('winter-popover-toggle').click();
    await expect(slider).toBeDisabled();
    await expect(page.locator('text=Reduced Motion is enabled')).toBeVisible();
  });

  test('/midsem follows Winter button cleanly and print media stays Paper/white', async ({ page }) => {
    await page.goto('/midsem');
    await expect(page.locator('[role="radiogroup"][aria-label="Theme"]')).toHaveCount(0);

    await page.getByTestId('winter-direct-btn').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter', { timeout: 2500 });

    const winterBg = await page.evaluate(
      () => getComputedStyle(document.querySelector('.midsem-shell')!).backgroundColor
    );
    expect(winterBg).toBe('rgb(238, 243, 247)');

    await page.emulateMedia({ media: 'print' });
    const printBg = await page.evaluate(
      () => getComputedStyle(document.querySelector('.midsem-shell')!).backgroundColor
    );
    expect(printBg).toBe('rgb(255, 255, 255)');
  });
});
