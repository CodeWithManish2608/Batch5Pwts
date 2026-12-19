import { expect, test } from '@playwright/test';

test('calculates the average salary in the first static table', async ({ page }) => {
  await page.goto('https://automationpracticehubapp.netlify.app/e');

  await page.getByTestId('login-username').fill('Admin');
  await page.getByTestId('login-password').fill('Hello@123');
  await page.getByTestId('login-submit').click();

  await page.getByTestId('nav-advanced-elements').click();

  const staticTable = page.getByTestId('static-table');
  await expect(staticTable).toBeVisible();

  const headers = await staticTable.locator('thead th').allTextContents();
  const salaryColumnIndex = headers.findIndex((header) => header.trim() === 'Salary');
  expect(salaryColumnIndex).toBeGreaterThanOrEqual(0);

  const salaryValues = await staticTable.locator('tbody tr').evaluateAll(
    (rows, columnIndex) =>
      rows.map((row) => row.querySelectorAll('td')[columnIndex]?.textContent?.trim() ?? ''),
    salaryColumnIndex,
  );
  expect(salaryValues.length).toBeGreaterThan(0);

  const salaries = salaryValues.map((value) => Number(value.replace(/[$,]/g, '')));
  expect(salaries.every(Number.isFinite)).toBeTruthy();

  const averageSalary = salaries.reduce((total, salary) => total + salary, 0) / salaries.length;
  console.log(`Average salary in the first static table: $${averageSalary.toFixed(2)}`);
});
