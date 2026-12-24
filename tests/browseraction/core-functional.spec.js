import { test, expect } from '@playwright/test'


const BASE_URL = 'https://www.saucedemo.com';

const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

// Reusable login function
async function login(page, username = USERNAME, password = PASSWORD) {
  await page.goto(BASE_URL);
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
}

test.describe('SauceDemo Test Suite', () => {

  // TC01 - Valid Login
  test('TC01 - Login with valid credentials', async ({ page }) => {
    await login(page);

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  // TC02 - Invalid Password
  test('TC02 - Login with invalid password', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_password');

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username and password do not match');
  });

  // TC03 - Empty Credentials
  test('TC03 - Login with empty credentials', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username is required');
  });

  // TC04 - Locked Out User
  test('TC04 - Login with locked out user', async ({ page }) => {
    await login(page, 'locked_out_user', PASSWORD);

    await expect(page.locator('[data-test="error"]'))
      .toContainText('locked out');
  });

  // TC05 - Verify Inventory Products
  test('TC05 - Verify inventory products are displayed', async ({ page }) => {
    await login(page);

    const products = page.locator('.inventory_item');

    await expect(products.first()).toBeVisible();
    await expect(products).toHaveCount(6);
  });

  // TC06 - Sort Products by Price Low to High
  test('TC06 - Sort products by price low to high', async ({ page }) => {
    await login(page);

    await page.locator('[data-test="product-sort-container"]')
      .selectOption('lohi');

    const prices = await page.locator('.inventory_item_price')
      .allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    expect(numericPrices).toEqual(
      [...numericPrices].sort((a, b) => a - b)
    );
  });

  // TC07 - Add Product to Cart
  test('TC07 - Add product to cart', async ({ page }) => {
    await login(page);

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    await expect(page.locator('.shopping_cart_badge'))
      .toHaveText('1');

    await expect(
      page.locator('[data-test="remove-sauce-labs-backpack"]')
    ).toBeVisible();
  });

  // TC08 - Remove Product from Cart
  test('TC08 - Remove product from cart', async ({ page }) => {
    await login(page);

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item')).toHaveCount(1);

    await page.locator('[data-test="remove-sauce-labs-backpack"]')
      .click();

    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  // TC09 - Checkout with Missing First Name
  test('TC09 - Checkout with missing first name', async ({ page }) => {
    await login(page);

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();

    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('110001');

    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('First Name is required');
  });

  // TC10 - Successful End-to-End Checkout
  test('TC10 - Complete successful checkout', async ({ page }) => {
    await login(page);

    // Add product
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    // Open cart
    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Checkout
    await page.locator('[data-test="checkout"]').click();

    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('110001');

    await page.locator('[data-test="continue"]').click();

    // Verify checkout overview
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Finish order
    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('.complete-header'))
      .toHaveText('Thank you for your order!');

    await expect(page).toHaveURL(/checkout-complete.html/);
  });

});


