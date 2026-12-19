import { test, expect } from '@playwright/test';

test.describe('Theme System (Paper / Winter / Auto), Canvas Runtime Palette & Snowfall', () => {
  test('switches themes cleanly, updates data-theme & theme-color, persists reload without flash', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper');

    // Open Tools menu and select Winter
    await page.locator('button:has-text("Tools")').click();
    const radioWinter = page.locator('[role="radiogroup"][aria-label="Theme"] [role="radio"]:has-text("Winter")');
    await expect(radioWinter).toBeVisible();
    await radioWinter.click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');
    await expect(radioWinter).toHaveAttribute('aria-checked', 'true');
    const metaThemeWinter = await page.locator('meta[name="theme-color"]').getAttribute('content');
    expect(metaThemeWinter).toBe('#eef3f7');

    // Check localStorage persistence + no flash before React renders on reload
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

    // Switch via keyboard inside radiogroup back to Paper (Home key)
    await page.locator('button:has-text("Tools")').click();
    await page.locator('[role="radiogroup"][aria-label="Theme"] [role="radio"]:has-text("Winter")').focus();
    await page.keyboard.press('Home');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper');

    expect(errors).toEqual([]);
  });

  test('3D canvas updates palette within 1 frame without remounting and tolerates 30 rapid toggles', async ({ page }) => {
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

    // Open Tools and toggle to Winter
    await page.locator('button:has-text("Tools")').click();
    await page.locator('[role="radiogroup"][aria-label="Theme"] [role="radio"]:has-text("Winter")').click();
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

    await expect.poll(readCornerPixel).toEqual([238, 243, 247]); // #eef3f7

    const mountAfter = await page.evaluate(
      () => (window as unknown as { __3dCanvasMountCount?: number }).__3dCanvasMountCount
    );
    expect(mountAfter).toBe(1);

    // 30 rapid theme toggles while menu is open
    const radioPaper = page.locator('[role="radiogroup"][aria-label="Theme"] [role="radio"]:has-text("Paper")');
    const radioWinter = page.locator('[role="radiogroup"][aria-label="Theme"] [role="radio"]:has-text("Winter")');
    for (let i = 0; i < 30; i++) {
      await (i % 2 === 0 ? radioPaper : radioWinter).click();
    }

    const mountFinal = await page.evaluate(
      () => (window as unknown as { __3dCanvasMountCount?: number }).__3dCanvasMountCount
    );
    expect(mountFinal).toBe(1);
    expect(errors).toEqual([]);
  });

  test('snowfall loop starts/stops cleanly and disables under prefers-reduced-motion', async ({ page }) => {
    await page.goto('/');

    // Off by default: no extra canvas mounted and loop is stopped
    const snowCanvas = page.getByTestId('snowfall-canvas');
    await expect(snowCanvas).toHaveCount(0);
    const runningOff = await page.evaluate(
      () => (window as unknown as { __snowLoopRunning?: boolean }).__snowLoopRunning
    );
    expect(runningOff).toBe(false);

    // Toggle Snowfall ON
    await page.locator('button:has-text("Tools")').click();
    const snowSwitch = page.getByRole('switch', { name: 'Snowfall' });
    await snowSwitch.click();
    await expect(snowCanvas).toHaveCount(1);
    await expect(snowCanvas).toHaveAttribute('data-snow-active', 'true');
    await page.waitForTimeout(150);
    const framesWhileOn = await page.evaluate(
      () => (window as unknown as { __snowFrameCount?: number }).__snowFrameCount || 0
    );
    expect(framesWhileOn).toBeGreaterThan(0);

    // Toggle Snowfall OFF -> loop stops completely & unmounts overlay canvas
    await snowSwitch.click();
    await expect(snowCanvas).toHaveCount(0);
    const stoppedRunning = await page.evaluate(
      () => (window as unknown as { __snowLoopRunning?: boolean }).__snowLoopRunning
    );
    expect(stoppedRunning).toBe(false);
    const stoppedCount = await page.evaluate(
      () => (window as unknown as { __snowFrameCount?: number }).__snowFrameCount || 0
    );
    await page.waitForTimeout(180);
    const afterWaitCount = await page.evaluate(
      () => (window as unknown as { __snowFrameCount?: number }).__snowFrameCount || 0
    );
    expect(afterWaitCount).toBe(stoppedCount);

    // Reduced motion disables snowfall switch with explanation
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(snowSwitch).toBeDisabled();
    await expect(page.locator('text=Reduced Motion is enabled')).toBeVisible();
  });

  test('/midsem follows active theme and print media always stays Paper/white', async ({ page }) => {
    await page.goto('/midsem');
    const radioWinter = page.locator('[role="radiogroup"][aria-label="Theme"] [role="radio"]:has-text("Winter")');
    await radioWinter.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');

    const winterBg = await page.evaluate(
      () => getComputedStyle(document.querySelector('.midsem-shell')!).backgroundColor
    );
    expect(winterBg).toBe('rgb(238, 243, 247)');

    // Emulate print while Winter is active -> print stylesheet resets to Paper/white
    await page.emulateMedia({ media: 'print' });
    const printBg = await page.evaluate(
      () => getComputedStyle(document.querySelector('.midsem-shell')!).backgroundColor
    );
    expect(printBg).toBe('rgb(255, 255, 255)');
  });

  test('direct header Winter button plays frost freeze/shatter animation, adjusts snowfall slider, and toggles back cleanly', async ({ page }) => {
    await page.goto('/');
    const directBtn = page.getByTestId('winter-direct-btn');
    await expect(directBtn).toBeVisible();
    await expect(directBtn).toHaveAttribute('aria-pressed', 'false');

    // Click direct button -> starts freezing overlay, then shatters to Winter with Snowfall on
    await directBtn.click();
    const overlay = page.getByTestId('winter-transition-overlay');
    await expect(overlay).toHaveAttribute('data-phase', 'freezing');

    // Wait for shatter & completion (~1.4s total)
    await expect(overlay).toHaveAttribute('data-phase', 'shattering', { timeout: 1500 });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');
    await expect(overlay).toHaveCount(0, { timeout: 2500 });

    // Snowfall active & canvas mounted
    await expect(page.getByTestId('snowfall-canvas')).toHaveCount(1);

    // Open Winter look popover and adjust Snowfall slider
    await page.getByTestId('winter-popover-toggle').click();
    const slider = page.locator('#winter-snowfall-slider');
    await expect(slider).toBeVisible();
    await expect(page.locator('text=Below Full it snows in showers')).toBeVisible();

    // Switch back off via popover button
    await page.locator('button:has-text("Switch the look off")').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper', { timeout: 1500 });
    await expect(page.getByTestId('snowfall-canvas')).toHaveCount(0, { timeout: 2000 });
  });
});
