import { test, expect } from '@playwright/test';

test.describe('Smooth 3D Stage, Explain Topic Sync & Separated Lab Views', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('thefirstsemester.onboarded.v1', '1'));
  });

  test('removes redundant stage buttons and allows smooth drag without glitching or errors', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    const cv = page.locator('#cv');
    await expect(cv).toBeVisible();

    // Redundant buttons removed from #tools
    await expect(page.locator('#tools button[aria-label="Open this unit"]')).toHaveCount(0);
    await expect(page.locator('#tools button[aria-label*="Battery Saver"]')).toHaveCount(0);
    await expect(page.locator('#tools button[aria-label="Toggle auto-spin"]')).toHaveCount(0);
    await expect(page.locator('#tools button[aria-label="Reset camera view"]')).toHaveCount(0);

    // Essential controls remain cleanly reachable
    await expect(page.locator('#tools button:has-text("3D")')).toBeVisible();
    await expect(page.locator('#tools button:has-text("2D")')).toBeVisible();

    // Smooth mouse drag + double-click reset on #cv without tearing down loop
    const box = await cv.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.mouse.down();
    await page.mouse.move(box!.x + box!.width / 2 + 80, box!.y + box!.height / 2 + 25, {
      steps: 10,
    });
    await page.mouse.up();
    await cv.dblclick();

    await expect(cv).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('puts units bar on top, puts 3D stage inside Explain, and expands Study panel full width', async ({
    page,
  }) => {
    await page.goto('/?subject=math&unit=1');
    const tabContent = page.locator('#tab-content');
    await expect(tabContent).toBeVisible();

    // Units shifted to horizontal top bar (no vertical left column)
    const unitsBox = await page.locator('#units').boundingBox();
    const vw = page.viewportSize()?.width ?? 1440;
    expect(unitsBox).not.toBeNull();
    expect(unitsBox!.width).toBeGreaterThan(vw * 0.9);
    expect(unitsBox!.height).toBeLessThan(160);

    // #study expands full width across viewport
    const studyBox = await page.locator('#study').boundingBox();
    expect(studyBox).not.toBeNull();
    expect(studyBox!.width).toBeGreaterThan(vw * 0.95);

    // 3D #stage lives inside #study (Explain), with #cap step bar & Matching Topic links
    await expect(page.locator('#study [data-testid="explain-stage-pane"] #cv')).toBeVisible();
    await expect(page.locator('#stage #cap')).toHaveCount(0);
    const explainStepBar = tabContent.locator('#cap');
    await expect(explainStepBar).toBeVisible();
    await expect(explainStepBar).toContainText('Matching Topic:');

    // Topic-by-Topic with matching 3D Step buttons right below step bar
    const firstTopicCard = page.getByTestId('explain-topic-0');
    await expect(firstTopicCard).toBeVisible();
    await expect(firstTopicCard).toContainText('3D Focus');

    // Sync a later topic to its matching 3D step cleanly
    const thirdSyncBtn = page.getByTestId('topic-sync-3d-2');
    await thirdSyncBtn.click();
    await expect(thirdSyncBtn).toContainText('Active');

    // Switching to Notes expands reading content full width without remounting canvas
    await page.locator('#tabs button[role="tab"]:has-text("Notes")').click();
    await expect(tabContent).not.toContainText('Personal Student Notes');
    const notesContentBox = await tabContent.boundingBox();
    expect(notesContentBox).not.toBeNull();
    expect(notesContentBox!.width).toBeGreaterThan(vw * 0.9);
    const mountCount = await page.evaluate(
      () => (window as unknown as { __3dCanvasMountCount?: number }).__3dCanvasMountCount
    );
    expect(mountCount).toBe(1);
  });

  test('separates BEEE and Physics Theory vs Practical sections in Header and horizontal #units bar', async ({
    page,
  }) => {
    await page.goto('/?subject=beee&unit=1');

    // Header explicitly labels Theory bar above Practicals bar
    await expect(page.locator('#hd')).toContainText('Theory:');
    await expect(page.locator('#hd')).toContainText('Practicals:');

    // BEEE theory #units hides Lab Unit 6 (shows 5 theory units only)
    const unitButtons = page.locator('#units button.un');
    await expect(unitButtons).toHaveCount(5);
    await expect(page.locator('#units')).not.toContainText('BEEE Lab (LE 1–16)');
    await expect(page.locator('#units')).toContainText('Theory (U1–5)');
    await expect(page.locator('#units')).toContainText('Topics (8)');

    // Separate BEEE Practical tab switches units exclusively to BEEE Lab (LE 1-16)
    await page.getByTestId('header-tab-beee-practical').click();
    await expect(unitButtons).toHaveCount(1);
    await expect(page.locator('#units')).toContainText('BEEE Lab (LE 1–16)');
    await expect(page.locator('#units')).toContainText('LE-16');

    // Separate Physics Practical tab switches cleanly to Physics Lab (LE 1-12)
    await page.getByTestId('header-tab-phy-practical').click();
    await expect(unitButtons).toHaveCount(1);
    await expect(page.locator('#units')).toContainText('Engineering Physics Lab (LE 1–12)');
    await expect(page.locator('#units')).toContainText('LE-12');

    // Separate PPS Practical Lab tab opens PPS Lab cleanly
    await page.getByTestId('header-tab-pps-practical').click();
    await expect(page.locator('#units')).toContainText('17 Lab Exp');
  });
});
