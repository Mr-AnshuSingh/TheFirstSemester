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

    // Corner overlay #ovt is hidden from visual stage; 2D topic SVGs are hidden from Explain
    await expect(tabContent.locator('[data-testid="topic-2d-diagram"]')).toHaveCount(0);
    const ovtBox = await page.locator('#ovt').boundingBox();
    expect(ovtBox === null || (ovtBox.width <= 2 && ovtBox.height <= 2)).toBe(true);

    // 3D #stage docks inside the first matched topic (Math U1 Topic 4: Consistency), NOT forced onto unmatched Topic 1
    const firstTopicCard = page.getByTestId('explain-topic-0');
    await expect(firstTopicCard).toBeVisible();
    await expect(firstTopicCard).toContainText('Concept Breakdown');
    await expect(page.getByTestId('topic-sync-3d-0')).toHaveCount(0);

    const matchedDefaultCard = page.getByTestId('explain-topic-3');
    await expect(matchedDefaultCard.locator('[data-testid="topic-3d-slot"] [data-testid="explain-stage-pane"] #cv')).toBeVisible();
    await expect(page.locator('#stage #cap')).toHaveCount(0);
    // Inside a topic card, only that topic's single matching 3D caption renders (no 1..N all-steps dots bar)
    const explainStepBar = matchedDefaultCard.locator('#cap');
    await expect(explainStepBar).toBeVisible();
    await expect(explainStepBar.locator('.dots')).toHaveCount(0);

    // Other matched topics (e.g. Topic 5 Eigenvalues) also show their 3D diagram visibly right away (zero-loop snapshot)
    const eigenTopicCard = page.getByTestId('explain-topic-4');
    await expect(eigenTopicCard.getByTestId('topic-3d-preview-4').locator('canvas')).toBeVisible();

    // Clicking Topic 5's preview/button promotes the single interactive #cv into Topic 5 without remounting
    await page.getByTestId('topic-sync-3d-4').click();
    await expect(page.getByTestId('topic-sync-3d-4')).toContainText('Active');
    await expect(eigenTopicCard.locator('[data-testid="topic-3d-slot"] #cv')).toBeVisible();

    // ScrollReveal reveals cards smoothly without trapping elements invisible & sticky progress updates
    await expect(page.getByTestId('explain-topic-0')).toHaveAttribute('data-revealed', 'true');
    const customScrollbar = await page.evaluate(() => getComputedStyle(document.documentElement).scrollbarColor);
    expect(customScrollbar).toContain('rgb');
    await expect(page.getByTestId('study-scroll-progress')).toBeAttached();

    // Switching to Notes shows dedicated 2D diagrams and expands reading content full width without remounting canvas
    await page.locator('#tabs button[role="tab"]:has-text("Notes")').click();
    await expect(tabContent).not.toContainText('Personal Student Notes');
    await expect(page.getByTestId('notes-2d-diagram-0')).toBeVisible();
    const notesContentBox = await tabContent.boundingBox();
    expect(notesContentBox).not.toBeNull();
    expect(notesContentBox!.width).toBeGreaterThan(vw * 0.9);

    // Scrolling down smoothly hides Header & #units off-screen while #tabs stays sticky at top (full-screen study)
    await page.evaluate(() => window.scrollTo(0, 420));
    await page.waitForTimeout(150);
    const scrolledUnitsBox = await page.locator('#units').boundingBox();
    const stickyTabsBox = await page.getByTestId('study-tabs-bar').boundingBox();
    expect(scrolledUnitsBox).not.toBeNull();
    expect(stickyTabsBox).not.toBeNull();
    expect(scrolledUnitsBox!.y + scrolledUnitsBox!.height).toBeLessThanOrEqual(4);
    expect(stickyTabsBox!.y).toBeLessThanOrEqual(2);
    await expect(page.getByTestId('study-scroll-top')).toBeVisible();

    const mountCount = await page.evaluate(
      () => (window as unknown as { __3dCanvasMountCount?: number }).__3dCanvasMountCount
    );
    expect(mountCount).toBe(1);
  });

  test('removes Group A text, shows teacher name in #units without Theory/Practical buttons, and keeps Labs in Header', async ({
    page,
  }) => {
    await page.goto('/?subject=beee&unit=1');

    // Header has no Group A text and places Sem I restore chip directly after "Semester I" text inside #brand
    await expect(page.locator('#hd')).not.toContainText('Group A');
    await page.locator('button[aria-label="Hide semester guide bar"]').click();
    const semRestoreBtn = page.locator('#brand button[aria-label="Show semester selector bar"]');
    await expect(semRestoreBtn).toBeVisible();
    const brandBox = await page.locator('#brand').boundingBox();
    const restoreBox = await semRestoreBtn.boundingBox();
    expect(brandBox).not.toBeNull();
    expect(restoreBox).not.toBeNull();
    expect(restoreBox!.x).toBeGreaterThan(brandBox!.x + 80);
    expect(restoreBox!.x).toBeLessThan(brandBox!.x + 220);
    const restoreColors = await semRestoreBtn.evaluate((el) => {
      const s = getComputedStyle(el);
      return { color: s.color, bg: s.backgroundColor };
    });
    expect(restoreColors.color).toBe('rgb(43, 42, 40)');
    expect(restoreColors.color).not.toBe(restoreColors.bg);

    // Header explicitly labels Theory bar above Practicals bar
    await expect(page.locator('#hd')).toContainText('Theory:');
    await expect(page.locator('#hd')).toContainText('Practicals:');

    // BEEE #units removes Theory/Practical buttons and shows the teacher's name
    const unitButtons = page.locator('#units button.un');
    await expect(unitButtons).toHaveCount(5);
    await expect(page.locator('#units')).not.toContainText('BEEE Lab (LE 1–16)');
    await expect(page.locator('#units')).not.toContainText('Theory (U1–5)');
    await expect(page.locator('#units')).not.toContainText('Practical (');
    await expect(page.getByTestId('unit-faculty-name')).toContainText('Vikash Kumar');
    const facBox = await page.getByTestId('unit-faculty-name').boundingBox();
    const subjectLineBox = await page
      .getByTestId('unit-subject-meta')
      .locator('> div')
      .first()
      .boundingBox();
    expect(facBox).not.toBeNull();
    expect(subjectLineBox).not.toBeNull();
    expect(facBox!.y).toBeGreaterThanOrEqual(subjectLineBox!.y + subjectLineBox!.height);
    expect(facBox!.x).toBeLessThanOrEqual(subjectLineBox!.x + 12);
    await expect(page.locator('#units')).toContainText('Topics (8)');

    // Live 2D canvas diagram is hidden in Explain and rendered in Notes; Static Vector Sketch dialog keeps non-overlapping Inductor vs Capacitor labels
    await expect(page.locator('#tab-content [data-testid="topic-2d-diagram"]')).toHaveCount(0);
    await page.locator('#tabs button[role="tab"]:has-text("Notes")').click();
    await expect(page.getByTestId('notes-2d-diagram-0')).toBeVisible();
    await expect(page.locator('[data-testid="notes-2d-diagram-0"] canvas')).toBeVisible();
    await page.locator('[data-testid="notes-2d-diagram-0"] button:has-text("Static Vector Sketch")').click();
    await expect(page.locator('[role="dialog"] .dg-themed svg')).toBeVisible();
    const svgMetrics = await page.evaluate(() => {
      const svg = document.querySelector('[role="dialog"] .dg-themed svg');
      if (!svg) return null;
      const texts = Array.from(svg.querySelectorAll('text')).map((el) => {
        const b = (el as SVGTextElement).getBBox();
        return {
          text: el.textContent || '',
          x: b.x,
          right: b.x + b.width,
        };
      });
      const ind = texts.find((t) => t.text.includes('Inductor'));
      const cap = texts.find((t) => t.text.includes('Capacitor'));
      const footer = texts.find((t) => t.text.includes('dissipates'));
      return {
        ind,
        cap,
        footer,
        svgViewBoxWidth: (svg as SVGSVGElement).viewBox.baseVal.width || 360,
      };
    });
    expect(svgMetrics).not.toBeNull();
    expect(svgMetrics!.ind!.right).toBeLessThanOrEqual(svgMetrics!.cap!.x);
    expect(svgMetrics!.footer!.right).toBeLessThanOrEqual(svgMetrics!.svgViewBoxWidth);
    await page.locator('[role="dialog"] button[aria-label="Close diagram preview"]').click();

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
