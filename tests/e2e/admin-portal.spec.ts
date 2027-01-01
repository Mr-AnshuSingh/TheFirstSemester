import { test, expect } from '@playwright/test';

test.describe('Faculty & Prime Admin CMS Integration', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('thefirstsemester.onboarded.v1', '1'));
  });

  test('protects admin APIs when unauthenticated and returns public content overrides', async ({
    request,
  }) => {
    const meRes = await request.get('/api/admin/me');
    expect(meRes.status()).toBe(200);
    const meData = await meRes.json();
    expect(meData.ok).toBe(true);
    expect(meData.authenticated).toBe(false);
    expect(meData.member).toBeNull();

    const primeRes = await request.get('/api/admin/prime/members');
    expect(primeRes.status()).toBe(401);

    const analyticsRes = await request.get('/api/admin/prime/analytics');
    expect(analyticsRes.status()).toBe(401);

    const revRes = await request.get('/api/admin/revisions');
    expect(revRes.status()).toBe(401);

    const aiRes = await request.post('/api/admin/ai-edit', {
      data: {
        subjectId: 'math',
        entityType: 'topic',
        entityKey: 'math:0:0',
        instruction: 'test',
        currentContent: {},
      },
    });
    expect(aiRes.status()).toBe(401);

    const ovRes = await request.get('/api/content-overrides');
    expect(ovRes.status()).toBe(200);
    const ovData = await ovRes.json();
    expect(ovData.ok).toBe(true);
    expect(typeof ovData.overrides).toBe('object');
  });

  test('renders /admin sign-in and /admin/prime guard cleanly on desktop and 390px mobile', async ({
    page,
  }) => {
    await page.goto('/admin');
    await expect(page.getByRole('heading', { name: 'Subject Teacher AI Editor' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Faculty & Admin Sign-In/i })).toBeVisible();

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);

    await page.goto('/admin/prime');
    await expect(page.getByRole('heading', { name: /Prime Admin Control Center/i })).toBeVisible();
    await expect(page.locator('text=Go to /admin Sign-In')).toBeVisible();
  });

  test('shows Faculty & Prime Admin CMS link in Tools dropdown menu', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const toolsBtn = page.locator('button[title="Study Tools & Hub"]');
    await expect(toolsBtn).toBeVisible();
    await toolsBtn.click();
    const adminLink = page.getByRole('menuitem', { name: /Faculty & Prime Admin CMS/i });
    await expect(adminLink).toBeVisible();
    await expect(adminLink).toHaveAttribute('href', '/admin');
  });
});
