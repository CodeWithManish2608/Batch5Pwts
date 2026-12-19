import { expect, test } from '@playwright/test';

test('adds the first two products, applies a coupon, and checks out', async ({ page }) => {
  await page.goto('https://automationpracticehubapp.netlify.app/e');

  await page.getByTestId('login-username').fill('Admin');
  await page.getByTestId('login-password').fill('Hello@123');
  await page.getByTestId('login-submit').click();

  await expect(page.getByTestId('nav-ecommerce')).toBeVisible();
  await page.getByTestId('nav-ecommerce').click();

  const addToCartButtons = page.locator('[data-testid^="add-cart-btn-"]');
  await addToCartButtons.nth(0).click();
  await addToCartButtons.nth(1).click();

  await page.getByTestId('cart-toggle-btn').click();
  await expect(page.getByTestId('cart-item-1')).toBeVisible();
  await expect(page.getByTestId('cart-item-2')).toBeVisible();

  await page.getByTestId('coupon-input').fill('QA50');
  await page.getByTestId('apply-coupon-btn').click();
  await expect(page.getByTestId('coupon-active')).toContainText('QA50');

  const total = (await page.locator('#cart-total').innerText()).trim();
  console.log(`Cart total after coupon: ${total}`);

  await page.getByTestId('checkout-btn').click();
  await expect(page.getByText('Order Placed Successfully! Thank you for shopping.')).toBeVisible();
});
