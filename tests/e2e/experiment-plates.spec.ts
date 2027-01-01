import { test, expect } from '@playwright/test';

test.describe('Interactive Experiment Plates (Physics LE 1-12, BEEE LE 1-16, PPS LE 1-17)', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('thefirstsemester.onboarded.v1', '1'));
  });

  test('renders Newton’s Rings Plate (phy-le2) with interactive trace toggle, live canvas, presets, and zero overflow', async ({
    page,
  }) => {
    await page.goto('/?subject=phy&unit=6&tab=notes');

    const plate = page.getByTestId('experiment-plate-phy-le2');
    await plate.scrollIntoViewIfNeeded();
    await expect(plate).toBeVisible();
    await expect(plate).toContainText('Newton’s Rings');
    await expect(plate).toContainText('DARK-RING DIAMETERS');

    // Trace rays toggle changes aria-pressed
    const traceBtn = plate.locator('button:has-text("TRACE RAYS")');
    await expect(traceBtn).toHaveAttribute('aria-pressed', 'false');
    await traceBtn.click();
    await expect(traceBtn).toHaveAttribute('aria-pressed', 'true');

    // Wavelength preset updates live readout table
    await plate.locator('button:has-text("473")').click();
    await expect(plate).toContainText('473 nm');

    // Both canvases render visibly
    await expect(plate.locator('canvas').first()).toBeVisible();
    await expect(plate.locator('canvas').nth(1)).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(overflow).toBe(false);
  });

  test('renders BEEE Lab Plates and PPS OOP Plates cleanly inside Notes and Modal', async ({
    page,
  }) => {
    await page.goto('/?subject=beee&unit=6&tab=notes');
    const beeePlate = page.getByTestId('experiment-plate-beee-le1');
    await expect(beeePlate).toBeVisible();
    await expect(beeePlate).toContainText('Ohm’s Law Bench');
    await expect(beeePlate.locator('canvas').first()).toBeVisible();

    // PPS LE-15 Virtual Polymorphism Plate renders inside Topics modal cleanly
    await page.goto('/?subject=pps&unit=6&tab=topics');
    const expBtn = page.locator('button:has-text("Experiment Plate")').nth(1);
    await expect(expBtn).toBeVisible();
    await expBtn.click();

    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    await expect(modal.getByTestId('experiment-plate-pps-le15')).toBeVisible();
    await expect(modal).toContainText('Virtual Polymorphism');
  });
});
