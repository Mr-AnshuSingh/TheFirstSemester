import { test, expect } from '@playwright/test';

test.describe('Dedicated /schedule Page (Room 14 Timetable & 2026 Holidays)', () => {
  test('header Schedule button navigates to /schedule, supports simulation, G1/G2 group toggle, Holidays & Winter theme without overflow', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.addInitScript(() => localStorage.setItem('thefirstsemester.onboarded.v1', '1'));
    await page.goto('/');

    const scheduleLink = page.getByTestId('header-schedule-link');
    await expect(scheduleLink).toBeVisible();
    await scheduleLink.click();

    await expect(page).toHaveURL(/\/schedule$/);
    await expect(page.locator('h1')).toContainText('Classes Scheduled & 2026 Calendar');
    await expect(page.getByTestId('live-class-banner')).toBeVisible();

    // Preview Time simulator -> Mon 10:30 AM shows IAI Period 1
    await page.getByTestId('schedule-sim-toggle').click();
    await page.locator('select[aria-label="Simulate day of week"]').selectOption('0');
    await page.locator('select[aria-label="Simulate time slot"]').selectOption('630');
    await expect(page.getByTestId('live-class-banner')).toContainText('IAI');

    // Lab group G2 switches cleanly
    const g2Btn = page.locator('[aria-label="Lab Group"] button:has-text("G2")');
    await g2Btn.click();
    await expect(g2Btn).toHaveAttribute('aria-pressed', 'true');

    // Switch to Holidays tab and search
    await page.locator('[role="tab"]:has-text("Holidays")').click();
    await expect(page.locator('h2')).toContainText('अवकाश-तालिका २०२६');
    await page.locator('input[aria-label="Search holidays"]').fill('Diwali');
    await expect(page.locator('tbody')).toContainText('Diwali');

    // Winter toggle works cleanly on /schedule
    await page.getByTestId('winter-direct-btn').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter', { timeout: 4000 });

    // Zero horizontal document overflow
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth + 1);
    expect(errors).toEqual([]);
  });
});
