import { test, expect } from '@playwright/test';

test.describe('Alerts, Frame & Windows Module', () => {

  test('Browser alert dialog', async ({ page }) => {
    page.on('dialog', dialog => dialog.accept());
    await page.goto('/alerts');
    await page.getByRole('button',{name:'Click me'}).click();
    await expect(page.locator('h1.text-center')).toContainText('Alerts');
  });

  test('should accept a confirm dialog and see Ok result', async ({ page }) => {
    page.on('dialog', dialog => dialog.accept());
    await page.goto('/alerts');
    await page.getByRole('button',{name:'Click me'}).click();
    await expect(page.locator('#confirmResult')).toContainText('Ok');
  });

  test('should enter text in a prompt dialog and see the result', async ({ page }) => {
    page.on('dialog', dialog => dialog.accept('Hello Playwright'));
    await page.goto('/alerts');
    await page.getByText('Click me').click();
    await expect(page.locator('#promptResult')).toContainText('Hello Playwright');
  });

  test('New browser window', async ({ context, page }) => {
    await page.goto('/browser-windows');
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('#windowButton').click(),
    ]);
    await newPage.waitForLoadState();
    await expect(newPage.locator('#sampleHeading')).toContainText('This is a sample page');
  });

  test('New browser tab', async ({ context, page }) => {
    await page.goto('/browser-windows');
    const [newTab] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('#tabButton').click(),
    ]);
    await newTab.waitForLoadState();
    await expect(newTab.locator('#sampleHeading')).toContainText('This is a sample page');
  });

});
