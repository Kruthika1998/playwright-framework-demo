import { test, expect } from '@playwright/test';

test.describe('Elements Module', () => {

  test('Text box form', async ({ page }) => {
    await page.goto('/text-box');
    await page.getByRole('textbox',{name:'Full Name'}).fill('Kruthika');
    await page.getByRole('textbox',{name:'Email'}).fill('kruthika@example.com');
    await page.getByRole('textbox',{name:'Current Address'}).fill('123 Main Street, Bangalore');
    await page.getByRole('textbox',{name:'Permanent Address'}).fill('456 Park Avenue, Bangalore');
    await page.locator('#submit').scrollIntoViewIfNeeded();
    await page.locator('#submit').click();

    await expect(page.locator('#output #name')).toContainText('Kruthika');
    await expect(page.locator('#output #email')).toContainText('kruthika@example.com');
  });

  test('Checkbox', async ({ page }) => {
    await page.goto('/checkbox');
   
    await page.locator('#result').click();

    await expect(page.locator('#result')).toBeChecked();
  });

  test('Radio button', async ({ page }) => {
    await page.goto('/radio-button');
    await page.locator('.mt-3').click();

    await expect(page.locator('.mt-3')).toBeChecked();
  });

  test('Double Click Me button', async ({ page }) => {
    await page.goto('/buttons');
    await page.locator('#doubleClickBtn').dblclick();

    await expect(page.locator('#doubleClickMessage')).toContainText('You have done a double click');
  });

  test('Right Click Me button', async ({ page }) => {
    await page.goto('/buttons');
    await page.locator('#rightClickBtn').click({ button: 'right' });

    await expect(page.locator('#rightClickMessage')).toContainText('You have done a right click');
  });

  test('Web Table', async ({ page }) => {
    await page.route('**/*googlesyndication*', route => route.abort());
    await page.route('**/*doubleclick*', route => route.abort());
    await page.route('**/*googletagmanager*', route => route.abort());
    await page.goto('/webtables');
    await page.locator('#addNewRecordButton').click();

    await page.getByRole('textbox',{name:'First Name'}).fill('Kruthika');
    await page.getByRole('textbox',{name:'Last Name'}).fill('M V');
    await page.getByPlaceholder('name@example.com').fill('kruthika@example.com');
    await page.getByPlaceholder('Age').fill('28');
    await page.getByPlaceholder('Salary').fill('60000');
    await page.locator('#department').fill('QA');
    await page.locator('#submit').click();

  //I have added waittimeout so that the table will be visible for few seconds 
    await expect(page.locator('.modal-content')).not.toBeVisible({ timeout: 10000 });
    await expect(page.getByText('Kruthika').first()).toBeVisible({ timeout: 15000 });
  });

});
