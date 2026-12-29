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

    // Live animated 2D canvas renders in Notes
    await expect(page.locator('[data-testid="notes-2d-diagram-0"] canvas')).toBeVisible();

    // Toggle Classical AI Archive cleanly and switch back to BEU [100105]
    const switcher = page.getByTestId('ai-curriculum-switcher');
    await expect(switcher).toBeVisible();
    await switcher.locator('button:has-text("Classical AI Archive")').click();
    await expect(content).toContainText('Classical AI Archive');
    await expect(content).toContainText('PEAS');

    await switcher.locator('button:has-text("BEU Syllabus [100105]")').click();
    await expect(content).toContainText('BEU Official Syllabus');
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
    await expect(page.locator('#tab-content')).toContainText('10 concept questions');
    await expect(page.locator('#tab-content')).toContainText('Q10');
  });

  test('/endsem Hub displays live mastery sync, guess filters, and separated Practical & Viva Survival', async ({
    page,
  }) => {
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
});
