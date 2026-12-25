import { test, expect } from '@playwright/test';

test.describe('First-Visit Welcome Landing Portal', () => {
  test('shows semester, track, and all 8 subjects on fresh visit with zero horizontal scroll or console errors', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');

    const portal = page.locator('#landing-portal');
    await expect(portal).toBeVisible();
    await expect(portal.getByAltText('The First Semester Logo')).toBeVisible();
    await expect(portal).toContainText('The First Semester');
    await expect(portal).not.toContainText('Unofficial Study Hub');
    await expect(portal).not.toContainText('B.Tech Group A');
    await expect(portal).toContainText('1st Semester');
    await expect(portal).toContainText('2nd Semester');
    await expect(portal).toContainText('Sem III–VIII');
    await expect(portal).toContainText('3D Study Notebook');
    await expect(portal).toContainText('Mid-Sem Hub');

    // All 8 curriculum subjects visible
    const subjectIds = ['math', 'phy', 'beee', 'ai', 'cfet', 'uhv', 'pps', 'eic'];
    for (const id of subjectIds) {
      await expect(page.getByTestId(`landing-subject-${id}`)).toBeVisible();
    }

    // Inline semester/track roadmap messages show cleanly without breaking route
    await page.locator('button:has-text("2nd Semester")').click();
    await expect(portal).toContainText('2nd Semester opens next term');
    await page.locator('button:has-text("1st Semester")').click();

    // No horizontal overflow
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    expect(errors).toEqual([]);
  });

  test('selecting a subject enters 3D Notebook cleanly, persists across reload, and can be reopened from header', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('#landing-portal')).toBeVisible();

    // Pick Physics from Landing Portal
    await page.getByTestId('landing-subject-phy').click();

    await expect(page.locator('#landing-portal')).toHaveCount(0);
    await expect(page.locator('#app')).toBeVisible();
    await expect(page.locator('#brand')).toContainText('Semester I');
    await expect(page.locator('#brand')).not.toContainText('unit by unit');
    await expect(page.locator('#subs button.chip.on')).toContainText('Physics');

    // Reload stays inside 3D Notebook cleanly
    await page.reload();
    await expect(page.locator('#landing-portal')).toHaveCount(0);
    await expect(page.locator('#app')).toBeVisible();
    await expect(page.locator('#subs button.chip.on')).toContainText('Physics');

    // Returning from Header Start Page button reopens Landing Portal cleanly
    await page.getByTestId('header-open-landing').click();
    await expect(page.locator('#landing-portal')).toBeVisible();
  });

  test('deep link query parameters bypass landing portal directly and Mid-Sem track routes to /midsem subject', async ({
    page,
    browser,
  }) => {
    // 1. Fresh context with ?subject=beee&unit=2 opens 3D Notebook directly
    await page.goto('/?subject=beee&unit=2');
    await expect(page.locator('#landing-portal')).toHaveCount(0);
    await expect(page.locator('#app')).toBeVisible();
    await expect(page.locator('#subs button.chip.on')).toContainText('BEEE');

    // 2. Truly fresh context picking Mid-Sem Hub + BEEE opens /midsem?subject=100111
    const freshCtx = await browser.newContext({ viewport: page.viewportSize() || { width: 1280, height: 720 } });
    const freshPage = await freshCtx.newPage();
    await freshPage.goto('/');
    await expect(freshPage.locator('#landing-portal')).toBeVisible();

    await freshPage.locator('button:has-text("Mid-Sem Hub")').first().click();
    await freshPage.getByTestId('landing-subject-beee').click();

    await expect(freshPage).toHaveURL(/\/midsem\?subject=100111/);
    await expect(freshPage.locator('h1')).toContainText('Mid-Semester Exam Portal');
    await freshCtx.close();
  });

  test('separate BEEE Practical and Physics Practical tabs open Lab units directly from Landing Portal and Header', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('#landing-portal')).toBeVisible();

    // Dedicated Practical tabs visible on Landing Portal
    const landingBeeeLab = page.getByTestId('landing-beee-practical');
    const landingPhyLab = page.getByTestId('landing-phy-practical');
    await expect(landingBeeeLab).toBeVisible();
    await expect(landingPhyLab).toBeVisible();

    // 1 click on BEEE Practical opens Unit 6 (BEEE Lab LE 1-16) directly
    await landingBeeeLab.click();
    await expect(page.locator('#app')).toBeVisible();
    await expect(page.locator('#subs button.chip')).toHaveCount(8);

    const headerBeeeLab = page.getByTestId('header-tab-beee-practical');
    const headerPhyLab = page.getByTestId('header-tab-phy-practical');
    await expect(headerBeeeLab).toHaveAttribute('aria-pressed', 'true');
    await expect(headerPhyLab).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#stage')).toContainText('BEEE Lab (LE 1–16)');

    // 1 click on Header Physics Practical tab opens Unit 6 (Engineering Physics Lab LE 1-12)
    await headerPhyLab.click();
    await expect(headerPhyLab).toHaveAttribute('aria-pressed', 'true');
    await expect(headerBeeeLab).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#stage')).toContainText('Engineering Physics Lab (LE 1–12)');
  });
});
