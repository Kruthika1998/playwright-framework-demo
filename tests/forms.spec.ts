import { test, expect } from '@playwright/test';
import { PracticeFormPage } from '../pages/PracticeFormPage';

test.describe('Forms Module — Student Registration Form', () => {

  test('should fill all fields and submit the registration form successfully', async ({ page }) => {
    const form = new PracticeFormPage(page);
    await form.goto();

    await form.fillFirstName('Kruthika');
    await form.fillLastName('M V');
    await form.fillEmail('kruthika@example.com');
    await form.selectGender('Female');
    await form.fillMobile('9876543210');
    await form.setDateOfBirth('15', 'January', '1990');
    await form.addSubject('Maths');
    await form.selectHobby('Sports');
    await form.fillCurrentAddress('123 Test Street, Test City');
    await form.selectState('NCR');
    await form.selectCity('Delhi');

    await form.submitForm();

    await expect(page.locator('.modal-content')).toBeVisible();
    await expect(page.locator('#example-modal-sizes-title-lg')).toContainText('Thanks for submitting the form');

    const tbody = page.locator('.table-dark tbody tr');

    const nameRow = tbody.filter({ has: page.locator('td', { hasText: 'Student Name' }) });
    await expect(nameRow.locator('td').last()).toContainText('Kruthika M V');

    const emailRow = tbody.filter({ has: page.locator('td', { hasText: 'Student Email' }) });
    await expect(emailRow.locator('td').last()).toContainText('kruthika@example.com');

    const genderRow = tbody.filter({ has: page.locator('td', { hasText: 'Gender' }) });
    await expect(genderRow.locator('td').last()).toContainText('Female');

    const mobileRow = tbody.filter({ has: page.locator('td', { hasText: 'Mobile' }) });
    await expect(mobileRow.locator('td').last()).toContainText('9876543210');

    const stateCityRow = tbody.filter({ has: page.locator('td', { hasText: 'State and City' }) });
    await expect(stateCityRow.locator('td').last()).toContainText('NCR Delhi');
  });

});
