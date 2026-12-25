import { test, expect } from '@playwright/test';

test.describe('reanime.cz Winter Look: Single Snowflake Button, Freeze/Shatter, Curtains, Snow Caps & Parallax Snow', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('thefirstsemester.onboarded.v1', '1'));
  });

  test('renders single snowflake icon with promo tooltip, removes mode selector everywhere, and persists reload cleanly', async ({
    page,
  }) => {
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

    // Single snowflake button starts OFF (no popover yet, promo tooltip appears after 2.5s)
    const snowflakeBtn = page.getByTestId('winter-direct-btn');
    await expect(snowflakeBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByTestId('winter-popover-menu')).toHaveCount(0);

    const promoTip = page.getByTestId('winter-promo-tip');
    await expect(promoTip).toBeVisible({ timeout: 4500 });
    await expect(promoTip).toContainText('WINTER LOOK');
    await expect(promoTip).toContainText('Freeze the page and let it snow.');

    // 1 click on snowflake button hides tip and plays Freeze -> Crack -> Shatter into Winter Look
    await snowflakeBtn.click();
    await expect(promoTip).toHaveCount(0);

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter', { timeout: 4000 });
    await expect(snowflakeBtn).toHaveAttribute('aria-pressed', 'true');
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

  test('3D canvas updates palette cleanly without remounting and tolerates reduced-motion rapid toggles', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    await page.waitForFunction(
      () => (window as unknown as { __3dCanvasReady?: boolean }).__3dCanvasReady === true
    );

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

    // Switch to Winter via snowflake button
    const btn = page.getByTestId('winter-direct-btn');
    await btn.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter', { timeout: 4000 });
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

    await expect.poll(readCornerPixel).toEqual([238, 243, 247]); // #eef3f7

    // Wait for Freeze/Shatter overlay to finish cleanly before switching back
    await expect(page.getByTestId('winter-transition-overlay')).toHaveCount(0, { timeout: 4500 });

    // Toggle off and on under reduced motion rapidly (zero remount, zero errors)
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await btn.click(); // opens popover while in Winter
    await page.getByTestId('winter-switch-off-btn').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper');
    await btn.click(); // immediately applies Winter
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');

    const mountFinal = await page.evaluate(
      () => (window as unknown as { __3dCanvasMountCount?: number }).__3dCanvasMountCount
    );
    expect(mountFinal).toBe(1);
    expect(errors).toEqual([]);
  });

  test('plays Freeze/Crack/Shatter Apply overlay, mounts Catmull-Rom snow caps & 3-layer snow, and plays Rounded-Curtain Thaw Remove overlay', async ({
    page,
  }) => {
    await page.goto('/');

    // Off by default
    const snowOverlay = page.getByTestId('snowfall-canvas');
    await expect(snowOverlay).toHaveCount(0);
    await expect(page.locator('.xf-cap')).toHaveCount(0);
    const runningOff = await page.evaluate(
      () => (window as unknown as { __snowLoopRunning?: boolean }).__snowLoopRunning
    );
    expect(runningOff).toBe(false);

    // Click single snowflake icon -> Freeze -> Crack -> Shatter
    const snowflakeBtn = page.getByTestId('winter-direct-btn');
    await snowflakeBtn.click();

    const overlay = page.getByTestId('winter-transition-overlay');
    await expect(overlay).toHaveAttribute('data-target', 'winter');
    await expect(overlay).toHaveAttribute('data-phase', 'freezing');
    await expect(overlay).toHaveAttribute('data-phase', 'cracking', { timeout: 3000 });
    await expect(overlay).toHaveAttribute('data-phase', 'shattering', { timeout: 2500 });
    await expect(overlay).toHaveCount(0, { timeout: 2500 });

    // Winter applied, crystal canvas snow active, logo snow cap visible, and snow caps draped cleanly
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');
    await expect(snowOverlay).toHaveCount(1);
    await expect(page.getByTestId('logo-snow-cap')).toBeVisible();
    await expect.poll(
      () => page.evaluate(() => (window as unknown as { __snowFrameCount?: number }).__snowFrameCount || 0)
    ).toBeGreaterThan(1);

    const capCount = await page.locator('.xf-cap').count();
    expect(capCount).toBeGreaterThan(0);

    // Zero snow caps on forbidden places (#subs, #units, #stage, #practical-tabs, hidden elements)
    const misplacedHome = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('.xf-cap')).filter((cap) => {
        const p = cap.parentElement;
        if (!p) return true;
        return Boolean(p.closest('#subs, #units, #stage, #practical-tabs, .sr-only, [role="tablist"]'));
      }).length;
    });
    expect(misplacedHome).toBe(0);

    // Clicking snowflake when ON opens compact popover with Snowfall slider + Switch the look off
    await snowflakeBtn.click();
    const pop = page.getByTestId('winter-popover-menu');
    await expect(pop).toBeVisible();
    const popBox = await pop.boundingBox();
    const vw = page.viewportSize()?.width ?? 1440;
    expect(popBox).not.toBeNull();
    expect(popBox!.x).toBeGreaterThanOrEqual(4);
    expect(popBox!.x + popBox!.width).toBeLessThanOrEqual(vw - 4);
    const slider = page.getByTestId('winter-snowfall-slider');
    await expect(slider).toBeVisible();
    await expect(pop).toContainText('Below Full it snows in showers');

    // Adjust slider to Full (100%) and Off (0%)
    await slider.fill('100');
    await slider.dispatchEvent('change');
    await expect(page.getByTestId('winter-snowfall-readout')).toHaveText('Full');
    await expect(snowOverlay).toHaveAttribute('data-snow-mode', 'always');

    await slider.fill('70');
    await slider.dispatchEvent('change');
    await expect(page.getByTestId('winter-snowfall-readout')).toHaveText('70%');
    await expect(snowOverlay).toHaveAttribute('data-snow-mode', 'showers');

    // Click "Switch the look off" -> vertical rounded-top curtains melt back to Paper
    await page.getByTestId('winter-switch-off-btn').click();
    await expect(overlay).toHaveAttribute('data-target', 'paper');
    await expect(overlay.locator('.xo-strip').first()).toBeVisible();
    await expect(overlay).toHaveAttribute('data-phase', 'shattering', { timeout: 1500 });
    await expect(overlay).toHaveCount(0, { timeout: 3000 });

    // Back to Paper, snow, logo cap & snow caps cleaned up completely
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper');
    await expect(snowOverlay).toHaveCount(0);
    await expect(page.getByTestId('logo-snow-cap')).toHaveCount(0);
    await expect(page.locator('.xf-cap')).toHaveCount(0);

    // Reduced motion disables snowfall loop when turning Winter back on
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await snowflakeBtn.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');
    await expect(snowOverlay).toHaveCount(0);
    await snowflakeBtn.click();
    await expect(slider).toBeDisabled();
    await expect(pop).toContainText('Reduced motion is active');
  });

  test('/midsem follows Winter button cleanly with zero misplaced caps on skip-link/bars/pills and print stays Paper', async ({
    page,
  }) => {
    await page.goto('/midsem');
    await expect(page.locator('[role="radiogroup"][aria-label="Theme"]')).toHaveCount(0);

    await page.getByTestId('winter-direct-btn').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter', { timeout: 4000 });
    await expect(page.getByTestId('winter-transition-overlay')).toHaveCount(0, { timeout: 4500 });

    const winterBg = await page.evaluate(
      () => getComputedStyle(document.querySelector('.midsem-shell')!).backgroundColor
    );
    expect(winterBg).toBe('rgb(238, 243, 247)');

    const misplacedMidsem = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('.xf-cap'))
        .filter((cap) => {
          const p = cap.parentElement;
          if (!p) return true;
          // Allow only spacious top header navigation/resume actions; block skip-link, routine toggle, sticky 3-step bars, mobile dock & main content
          const allowedTopAction =
            Boolean(p.closest('header')) &&
            !p.closest('[data-testid="next-sitting-card"]') &&
            !p.hasAttribute('aria-expanded');
          return !allowedTopAction;
        })
        .map((cap) => (cap.parentElement?.textContent || '').trim());
    });
    expect(misplacedMidsem).toEqual([]);

    await page.emulateMedia({ media: 'print' });
    const printBg = await page.evaluate(
      () => getComputedStyle(document.querySelector('.midsem-shell')!).backgroundColor
    );
    expect(printBg).toBe('rgb(255, 255, 255)');
  });
});
