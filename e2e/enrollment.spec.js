const { test, expect } = require('@playwright/test');

test('Learner End-to-End Flow', async ({ page }) => {
  await page.goto('https://with-bugs.practicesoftwaretesting.com');

  // Wait for page to fully load
  await page.waitForLoadState('networkidle');

  // Click search box using placeholder (more reliable)
  await page.getByPlaceholder('Search').fill('Hammer');
  await page.keyboard.press('Enter');

  // Wait for Hammer text to appear
  await page.waitForSelector('text=Hammer');

  // Click first Hammer product
  await page.locator('text=Hammer').first().click();

  // Click Add to cart
  await page.getByRole('button', { name: /add to cart/i }).click();

  // Wait for cart badge
  await page.waitForSelector('.cart-quantity');

  const cartCount = await page.locator('.cart-quantity').innerText();

  expect(Number(cartCount)).toBeGreaterThan(0);
});