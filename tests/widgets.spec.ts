import { test, expect } from '@playwright/test';

test.describe('Widgets Module', () => {

  test('should select a date in the Date Picker widget', async ({ page }) => {
    await page.goto('/date-picker');
    const dateInput = page.locator('#datePickerMonthYearInput');
    await dateInput.fill('01/15/1990');
    await dateInput.press('Enter');

    await expect(dateInput).toHaveValue('01/15/1990');
  });

  test('should switch to the Origin tab in the Tabs widget', async ({ page }) => {
    await page.goto('/tabs');
    await page.locator('#demo-tab-origin').click();

    await expect(page.locator('#demo-tabpane-origin')).toBeVisible();
    await expect(page.locator('#demo-tabpane-origin')).not.toBeEmpty();
  });

  test('should select an option from the Select Menu', async ({ page }) => {
    await page.goto('/select-menu');
    // Open the "Select Value" react-select container
    const selectContainer = page.locator('#withOptGroup');
    await selectContainer.click();
    // Wait for and click the first visible option
    const firstOption = page.locator('[class*="-option"]').first();
    await firstOption.waitFor({ state: 'visible' });
    await firstOption.click();
    // Verify a value is now shown in the container
    await expect(selectContainer).not.toContainText('Select Option');
  });

  test('should drag the slider to change its value', async ({ page }) => {
    await page.goto('/slider');
    const slider = page.locator('.range-slider');
    const box = await slider.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width / 2 + 50, box.y + box.height / 2);
      await page.mouse.up();
    }
    const value = await page.locator('#sliderValue').inputValue();
    await expect(Number(value)).toBeGreaterThan(25);
  });

  test.skip('should expand the second section in the Accordian widget', async ({ page }) => {
    await page.route('**/*googlesyndication*', route => route.abort());
    await page.route('**/*doubleclick*', route => route.abort());
    await page.route('**/*googletagmanager*', route => route.abort());
    await page.goto('/accordian');
    // Section 1 is open by default — verify its content is visible
    await expect(page.locator('#section1Content')).toBeVisible();
    // Click section 2 button via JS to bypass any ad overlay
    await page.locator('#section2Heading button').evaluate((el: HTMLElement) => el.click());
    await expect(page.locator('#section2Content')).toBeVisible();
  });

});
