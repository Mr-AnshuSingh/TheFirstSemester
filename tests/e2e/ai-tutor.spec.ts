import { test, expect } from '@playwright/test';

test.describe('AI Tutor Safe KaTeX Rendering & Resilience', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('thefirstsemester.onboarded.v1', '1'));
  });

  test('should ask a doubt and render KaTeX display and inline math without unparsed artifacts', async ({
    page,
  }) => {
    await page.route('**/api/tutor', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          answer:
            '### Gauss Elimination Method\n\nTo solve the linear system:\n$$\\begin{bmatrix} 2 & 1 \\\\ 5 & 7 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 17 \\end{bmatrix}$$\n\nUsing elementary row transformations $R_2 \\to R_2 - 2.5 R_1$, we obtain $y = 1$ and back-substitute to find $x = 2$.\n\n$$\\boxed{x = 2,\\; y = 1}$$',
          isLiveAi: true,
          contextUsed: {
            subjectName: 'Mathematics - I',
            subjectCode: '100102',
            unitNumber: 1,
            unitTitle: 'Matrices & Linear Algebra',
          },
        }),
      });
    });

    await page.goto('/?subject=math&unit=1');

    const tutorTab = page.locator('#tabs button:has-text("AI Tutor")');
    await tutorTab.click();

    const input = page.locator('textarea[placeholder*="Ask any question"]');
    await expect(input).toBeVisible();
    await input.fill('Explain Gauss elimination step by step');

    const submitBtn = page.locator('button:has-text("Ask Tutor")');
    await submitBtn.click();

    const solutionCard = page.locator('.katex');
    await expect(solutionCard.first()).toBeVisible();

    const displayMath = page.locator('.katex-display');
    await expect(displayMath.first()).toBeVisible();

    const answerContainer = page.locator('#tab-content');
    const text = await answerContainer.innerText();
    expect(text).not.toContain('$$\\begin{bmatrix}');
    expect(text).not.toContain('\\boxed{');
  });

  test('should display accurate context chip text for 3 units and switch units via change-unit menu', async ({
    page,
  }) => {
    // 1. Math Unit 1
    await page.goto('/?subject=math&unit=1');
    const tutorTab = page.locator('#tabs button:has-text("AI Tutor")');
    await tutorTab.click();

    const chip = page.locator('span:has-text("Context:")');
    await expect(chip).toBeVisible();
    await expect(chip).toContainText('Mathematics');
    await expect(chip).toContainText('Unit 1:');

    // 2. Change unit via Change-unit dropdown menu to Unit 2
    const changeUnitBtn = page.locator('button[aria-label="Change syllabus unit"]');
    await expect(changeUnitBtn).toBeVisible();
    await changeUnitBtn.click();

    const menu = page.locator('div[role="menu"]');
    await expect(menu).toBeVisible();
    const unit2MenuItem = menu.locator('button:has-text("Unit 2:")');
    await expect(unit2MenuItem).toBeVisible();
    await unit2MenuItem.click();

    // Verify context chip updated to Unit 2
    await expect(chip).toContainText('Unit 2:');

    // 3. Navigate to Physics Unit 3
    await page.goto('/?subject=phy&unit=3');
    await tutorTab.click();
    await expect(chip).toContainText('Physics');
    await expect(chip).toContainText('Unit 3:');
  });

  test('should block double submit while request is in flight', async ({ page }) => {
    let requestCount = 0;
    await page.route('**/api/tutor', async (route) => {
      requestCount++;
      await new Promise((resolve) => setTimeout(resolve, 800));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          answer: '### Answer in one line\nFirst request response.\n### Step by step\nDone.\n### Formula used\nNone\n### Common slip\nNone\n### How to write it for full marks\nDone',
          isLiveAi: true,
        }),
      });
    });

    await page.goto('/?subject=pps&unit=1');
    const tutorTab = page.locator('#tabs button:has-text("AI Tutor")');
    await tutorTab.click();

    const input = page.locator('textarea[placeholder*="Ask any question"]');
    await input.fill('What is recursion?');

    const submitBtn = page.locator('button:has-text("Ask Tutor")');
    await submitBtn.click();

    // While in flight, the Ask Tutor button should not trigger duplicate requests
    // (a Stop button is shown or the button is disabled)
    const stopBtn = page.locator('button[title*="Stop generating"]').first();
    await expect(stopBtn).toBeVisible();

    // Try pressing Enter in textarea during generation
    await input.press('Enter');
    await page.waitForTimeout(300);

    // Wait for request to finish
    await expect(stopBtn).toBeHidden({ timeout: 5000 });
    expect(requestCount).toBe(1);
  });

  test('should not show stale response after switching units while request is pending', async ({ page }) => {
    await page.route('**/api/tutor', async (route) => {
      // Delay response by 1200ms
      await new Promise((resolve) => setTimeout(resolve, 1200));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          answer: '### Answer in one line\nDelayed answer for Unit 1.\n### Step by step\n1. Unit 1 step\n### Formula used\n$U_1$\n### Common slip\nNone\n### How to write it for full marks\nUnit 1 full marks',
          isLiveAi: true,
        }),
      });
    });

    await page.goto('/?subject=beee&unit=1');
    const tutorTab = page.locator('#tabs button:has-text("AI Tutor")');
    await tutorTab.click();

    const input = page.locator('textarea[placeholder*="Ask any question"]');
    await input.fill('Explain Ohm law for Unit 1');

    const submitBtn = page.locator('button:has-text("Ask Tutor")');
    await submitBtn.click();

    // While pending, switch to Unit 2 via change-unit menu
    const changeUnitBtn = page.locator('button[aria-label="Change syllabus unit"]');
    await changeUnitBtn.click();
    const unit2Option = page.locator('div[role="menu"] button:has-text("Unit 2:")');
    await unit2Option.click();

    // Wait for the delayed response to complete
    await page.waitForTimeout(1600);

    // Verify Unit 2's message stream does NOT display the response from Unit 1
    const unit2Content = page.locator('#tab-content');
    const unit2Text = await unit2Content.innerText();
    expect(unit2Text).not.toContain('Delayed answer for Unit 1.');
  });

  test('should adapt offline and live responses dynamically for tables, paragraphs, mindmaps, and user preferences', async ({
    page,
  }) => {
    // 1. Offline mode: no forced 5-section template; obeys explicit "without bullet points or headings"
    await page.route('**/api/tutor', async (route) => {
      await route.abort('failed');
    });

    await page.goto('/?subject=math&unit=1');
    const tutorTab = page.locator('#tabs button:has-text("AI Tutor")');
    await tutorTab.click();

    const input = page.locator('textarea[placeholder*="Ask any question"]');
    await input.fill('Explain eigenvalues without bullet points or headings');

    const submitBtn = page.locator('button:has-text("Ask Tutor")');
    await submitBtn.click();

    const offlineBadge = page.locator('text=Offline Syllabus Grounded');
    await expect(offlineBadge.first()).toBeVisible();

    const answerContainer = page.locator('#tab-content');
    const paragraphText = await answerContainer.innerText();
    expect(paragraphText).not.toContain('University Marking-Scheme Answer');
    expect(paragraphText).not.toContain('Theorem / Criterion Applicability Check');

    // Quick links and live 2D Atlas unit diagram thumbnails remain present
    await expect(page.locator('button:has-text("Open in Notes")').first()).toBeVisible();
    await expect(page.locator("text=From this unit's notes").first()).toBeVisible();
    await expect(page.locator('canvas[aria-label^="2D diagram thumbnail"]').first()).toBeVisible();

    // 2. Preferences bar persists choices & renders dynamic Markdown tables + Mind Maps
    const styleBtn = page.locator('button:has-text("Style")');
    await styleBtn.click();
    await page.locator('select[aria-label="Preferred language"]').selectOption('hindi');
    await page.locator('select[aria-label="Explanation depth"]').selectOption('quick');

    let capturedPrefs: Record<string, string> | undefined;
    await page.unroute('**/api/tutor');
    await page.route('**/api/tutor', async (route) => {
      const body = route.request().postDataJSON();
      capturedPrefs = body.preferences;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          answer:
            '| Law | Formula |\n| :--- | :--- |\n| First Law | $\\sum F = 0$ |\n| Second Law | $F = ma$ |\n\n```mindmap\nMatrices\n  Eigenvalues\n    Trace = Sum\n```',
          isLiveAi: true,
          appliedFormat: { language: 'hindi', depth: 'quick', style: 'table' },
        }),
      });
    });

    await input.fill('Give me only a comparison table and a mind map');
    await submitBtn.click();

    await expect.poll(() => capturedPrefs?.language).toBe('hindi');
    expect(capturedPrefs?.depth).toBe('quick');

    // Rendered Markdown <table> and interactive Mind Map must appear cleanly
    await expect(answerContainer.locator('table')).toBeVisible();
    await expect(answerContainer.locator('td:has-text("First Law")')).toBeVisible();
    await expect(answerContainer.locator('text=Concept Mind Map')).toBeVisible();
  });

  test('should jump to Notes tab when "Open in Notes" is clicked', async ({ page }) => {
    await page.route('**/api/tutor', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          answer: '### Answer in one line\nQuick solution.\n### Step by step\nStep 1.\n### Formula used\nFormula.\n### Common slip\nSlip.\n### How to write it for full marks\nMarks.',
          isLiveAi: true,
        }),
      });
    });

    await page.goto('/?subject=phy&unit=1');
    const tutorTab = page.locator('#tabs button:has-text("AI Tutor")');
    await tutorTab.click();

    const input = page.locator('textarea[placeholder*="Ask any question"]');
    await input.fill('What is simple harmonic motion?');

    const submitBtn = page.locator('button:has-text("Ask Tutor")');
    await submitBtn.click();

    // Wait for response and click "Open in Notes"
    const openInNotesBtn = page.locator('button:has-text("Open in Notes")');
    await expect(openInNotesBtn.first()).toBeVisible();
    await openInNotesBtn.first().click();

    // Verify active tab switched to Notes (Tab index 1)
    const notesTab = page.locator('#tabs button:has-text("Notes")');
    await expect(notesTab).toHaveClass(/on/);

    // Verify Notes tab content is displayed
    const notesHeader = page.locator('h3:has-text("Study Notebook")');
    await expect(notesHeader.first()).toBeVisible();
  });

  test('should render 390px mobile layout without horizontal scroll', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?subject=math&unit=1');

    const tutorTab = page.locator('#tabs button:has-text("AI Tutor")');
    await tutorTab.click();

    const input = page.locator('textarea[placeholder*="Ask any question"]');
    await expect(input).toBeVisible();

    // Online/Offline pill removed
    await expect(page.getByRole('group', { name: 'Tutor AI connectivity mode' })).toHaveCount(0);

    // Check document width
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });

  test('should preserve thread across tab switches, send follow-up history, and retry original user question', async ({
    page,
  }) => {
    const capturedPayloads: Array<{ question: string; history?: Array<{ role: string; text: string }> }> = [];
    let callCount = 0;

    await page.route('**/api/tutor', async (route) => {
      callCount++;
      const body = route.request().postDataJSON();
      capturedPayloads.push(body);

      if (callCount === 1) {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ ok: false, error: 'Simulated temporary outage' }),
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          answer:
            '### Answer in one line\nMatrix rank equals non-zero rows in echelon form.\n### Step by step\n1. Apply row ops.\n### Formula used\n$r(A)$\n### Common slip\nNone.\n### How to write it for full marks\nState pivots.',
          isLiveAi: true,
        }),
      });
    });

    await page.goto('/?subject=math&unit=1');
    await page.locator('#tabs button:has-text("AI Tutor")').click();

    const input = page.locator('textarea[placeholder*="Ask any question"]');
    await input.fill('Explain Rank of Matrix');
    await page.locator('button:has-text("Ask Tutor")').click();

    // First call failed -> offline fallback rendered with Retry button
    const retryBtn = page.locator('button:has-text("Retry")').first();
    await expect(retryBtn).toBeVisible();
    await retryBtn.click();

    // Retry must send original user question, NOT the fallback text
    await expect.poll(() => capturedPayloads.length).toBe(2);
    expect(capturedPayloads[1].question).toBe('Explain Rank of Matrix');

    // Switch away to Notes and back to AI Tutor -> thread stays intact
    await page.locator('button:has-text("Open in Notes")').first().click();
    await expect(page.locator('#tabs button:has-text("Notes")')).toHaveClass(/on/);
    await page.locator('#tabs button:has-text("AI Tutor")').click();
    await expect(page.locator('#tab-content')).toContainText('Matrix rank equals non-zero rows in echelon form.');

    // Follow-up sends prior turns inside history
    await page.locator('button:has-text("Explain in simple English")').first().click();
    await expect.poll(() => capturedPayloads.length).toBe(3);
    expect(capturedPayloads[2].history?.length).toBeGreaterThanOrEqual(2);
    expect(capturedPayloads[2].history?.some((h) => h.text.includes('Explain Rank of Matrix'))).toBe(true);
  });
});
