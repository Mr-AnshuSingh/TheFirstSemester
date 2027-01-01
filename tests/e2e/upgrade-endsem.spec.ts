import { test, expect } from '@playwright/test';

test.describe('Semester Upgrade & End-Sem Hub Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('thefirstsemester.onboarded.v1', '1'));
  });

  test('Study Notebook removes exam scheme clutter, runs live 2D diagrams, and toggles 04 AI Classical Archive', async ({
    page,
  }) => {
    await page.goto('/?subject=ai&unit=1&tab=notes');

    const content = page.locator('#tab-content');
    await expect(content).toContainText('Study Notebook');
    await expect(content).not.toContainText('Exam Revision Notes');
    await expect(content).not.toContainText('marking scheme');

    // Live animated 2D Atlas canvases (3 subtopic diagrams) render cleanly; legacy AnimatedTopicDiagram removed
    const notesDiagrams = page.locator('[data-testid="notes-2d-diagram-0"] canvas');
    await expect(notesDiagrams.first()).toBeVisible();
    expect(await notesDiagrams.count()).toBe(3);
    await expect(page.locator('[data-testid="animated-2d-diagram"]')).toHaveCount(0);

    // Toggle Classical AI Archive cleanly and switch back to BEU [100105]
    const switcher = page.getByTestId('ai-curriculum-switcher');
    await expect(switcher).toBeVisible();
    await switcher.locator('button:has-text("Classical AI Archive")').click();
    await expect(content).toContainText('Classical AI Archive');
    await expect(content).toContainText('PEAS');

    await switcher.locator('button:has-text("BEU Syllabus [100105]")').click();
    await expect(content).toContainText('BEU Official Syllabus');
    await expect(content.locator('nav[aria-label="Quick Topic Jump Index"]')).toBeVisible();
    await expect(content).toContainText('Unit Formula & Core Rule Cheat Card');
  });

  test('Topics tab supports 1-Mark Recall filters and Exam tab renders Guess Priority & Trap Cards', async ({
    page,
  }) => {
    await page.goto('/?subject=math&unit=1&tab=topics');
    const content = page.locator('#tab-content');
    await expect(content).toContainText('Recall Mastered');
    await expect(content.locator('button:has-text("Review Again")').first()).toBeVisible();

    await page.goto('/?subject=beee&unit=1&tab=exam');
    await expect(content).toContainText('Must-Do ★');
    await expect(content).toContainText('Exam Trap #1');
    await expect(content).toContainText('4–5M & 14M Full-Marks Structure');

    await page.goto('/?subject=ai&unit=1&tab=tutor');
    await expect(content).toContainText('BEU [100105] Case & Guardrail Format');
  });

  test('Standalone Practicals omit Unit 6/U6 labels and Quiz supports Shuffle Questions', async ({
    page,
  }) => {
    await page.goto('/?subject=beee&unit=6&tab=notes');
    const studyArea = page.locator('#study');
    await expect(studyArea).toContainText('Practical Lab');
    await expect(studyArea).not.toContainText('Unit 6');
    await expect(studyArea).not.toContainText('U6');

    await page.goto('/?subject=math&unit=1&tab=quiz');
    await expect(page.locator('button:has-text("Shuffle Questions")')).toBeVisible();
    await expect(page.locator('#tab-content')).toContainText('concept questions');
    await expect(page.locator('#tab-content')).toContainText('Q1');
  });

  test('/endsem Hub displays live mastery sync, guess filters, and separated Practical & Viva Survival', async ({
    page,
  }) => {
    // /endsem assertions
    await page.goto('/endsem');

    await expect(page.locator('h1:has-text("End-Semester Exam Hub")')).toBeVisible();
    await expect(page.locator('button:has-text("Must-Do ★")')).toBeVisible();
    await expect(page.locator('button:has-text("Print Exam Pack")')).toBeVisible();
    await expect(page.locator('text=Topics Cleared').first()).toBeVisible();

    // BEEE separates Units 1-5 from standalone Practical & Viva Survival (zero Unit 6)
    const main = page.locator('main');
    await expect(main).toContainText('Units 1–5 End-Sem Blueprints');
    await expect(main).toContainText('Practical & Viva Survival');
    await expect(main).not.toContainText('Unit 6');

    // No horizontal overflow at current viewport
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(overflow).toBe(false);
  });

  test('Mobile Tools menu fits cleanly inside viewport without overly tall expansion', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?subject=beee&unit=1&tab=explain');
    const toolsBtn = page.locator('button:has-text("Tools")').first();
    await expect(toolsBtn).toBeVisible();
    await toolsBtn.click();

    const menu = page.locator('#hd [role="menu"]');
    await expect(menu).toBeVisible();
    const box = await menu.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
    expect(box!.height).toBeLessThan(380);
  });
});
