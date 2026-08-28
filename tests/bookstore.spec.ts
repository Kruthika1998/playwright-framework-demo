import { test, expect } from '@playwright/test';

const timestamp = Date.now();
const testUser = {
  firstName: 'Test',
  lastName: 'User',
  userName: `testUser${timestamp}`,
  password: 'Test@1234!',
};

test.describe('Book Store Module', () => {

  test.beforeEach(async ({ page }) => {
    await page.route('**/*googlesyndication*', route => route.abort());
    await page.route('**/*doubleclick*', route => route.abort());
    await page.route('**/*googletagmanager*', route => route.abort());
  });

  test('should display books in the book store', async ({ page }) => {
    await page.goto('/books');

    await expect(page.getByPlaceholder('Type to search')).toBeVisible();
    await expect(page.locator('a[href*="/books?search="]').first()).toBeVisible({ timeout: 15000 });
  });

  test('should search for a book by title', async ({ page }) => {
    await page.goto('/books');

    await page.getByPlaceholder('Type to search').fill('Git');
    await expect(page.getByText('Git Pocket Guide')).toBeVisible();
  });

  test('should navigate to book detail page', async ({ page }) => {
    await page.goto('/books');

    await page.getByPlaceholder('Type to search').fill('Git Pocket Guide');
    await page.locator('a[data-discover="true"]').filter({ hasText: 'Git Pocket Guide' }).click();

    await expect(page).toHaveURL(/\/books\?search=/);
    await expect(page.locator('#ISBN-wrapper')).toBeVisible();
    await expect(page.locator('#title-wrapper')).toContainText('Git Pocket Guide');
  });

  test('should show login page with required fields', async ({ page }) => {
    await page.goto('/login');

    await expect(page.locator('#userName')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login')).toBeVisible();
    await expect(page.locator('#newUser')).toBeVisible();
  });

  test('should show error on invalid login credentials', async ({ page }) => {
    await page.goto('https://demoqa.com/login');

    await page.getByRole('textbox',{name: 'UserName'}).fill('invalidUser');
    await page.getByRole('textbox',{name: 'Password'}).fill('wrongPassword123!');
    await page.locator('#login').click();

    await expect(page.locator('#output')).toContainText('Invalid username or password!');
  });

  test('should register a new user and login', async ({ page }) => {
    // Step 1: go to login and click New User
    await page.goto('https://demoqa.com/login');
    await page.locator('#newUser').click();
    await expect(page).toHaveURL(/\/register/);

    // Step 2: fill registration form — credentials saved in testUser before this click
    await page.getByRole('textbox',{name:'First Name'}).fill(testUser.firstName);
    await page.getByRole('textbox',{name:'Last Name'}).fill(testUser.lastName);
    await page.getByRole('textbox',{name:'UserName'}).fill(testUser.userName);
    await page.getByRole('textbox',{name:'Password'}).fill(testUser.password);

    // Step 3: attempt reCAPTCHA
    try {
      const recaptchaFrame = page.frameLocator('iframe[title="reCAPTCHA"]');
      await recaptchaFrame.locator('#recaptcha-anchor').click({ timeout: 10000 });
      await page.waitForTimeout(2000);
    } catch {
      console.log('reCAPTCHA failed - unable to interact with CAPTCHA widget');
    }

    // Step 4: submit registration
    await page.locator('#register').click();
    await expect(page.locator('.modal-title')).toContainText('User Register Successfully', { timeout: 10000 });
    await page.locator('#closeSmallModal-ok').click();

    // Step 5: navigate back to login
    await expect(page).toHaveURL(/\/login/);

    // Step 6: login with saved credentials
    await page.getByRole('textbox',{name: 'UserName'}).fill(testUser.userName);
    await page.getByRole('textbox',{name: 'Password'}).fill(testUser.password);
    await page.locator('#login').click();

    await expect(page).toHaveURL(/\/profile/, { timeout: 15000 });
    await expect(page.locator('#userName-value')).toContainText(testUser.userName);
  });

  test('should display book details including author and publisher', async ({ page }) => {
    await page.goto('/books');

    await page.locator('#searchBox').fill("You Don't Know JS");
    await page.locator('a[data-discover="true"]').filter({ hasText: "You Don't Know JS" }).click();
    await expect(page.locator('#author-wrapper')).toBeVisible();
    await expect(page.locator('#publisher-wrapper')).toBeVisible();
    await expect(page.locator('#description-wrapper')).toBeVisible();
  });

});
