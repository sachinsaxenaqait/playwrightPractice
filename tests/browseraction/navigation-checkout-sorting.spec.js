
import {test, expect} from '@playwright/test'

const BASE_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

async function login(page) {
    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill(USERNAME);
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();
}

test.describe('TC15-TC22: Navigation, Checkout and Sorting', () => {

    test.beforeEach(async ({ page }) => {
        await login(page);
    });

    // TC15 - Verify cart persists after navigating back to inventory
    test('TC15 - Verify cart persists after navigation', async ({ page }) => {

        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        await page.locator('.shopping_cart_link').click();

        await expect(page.locator('.cart_item')).toHaveCount(1);

        await page.locator('[data-test="continue-shopping"]').click();

        await expect(page).toHaveURL(/inventory.html/);

        await expect(page.locator('.shopping_cart_badge'))
            .toHaveText('1');
    });

    // TC16 - Verify Continue Shopping navigation
    test('TC16 - Verify Continue Shopping button', async ({ page }) => {

        await page.locator('.shopping_cart_link').click();

        await page.locator('[data-test="continue-shopping"]').click();

        await expect(page).toHaveURL(/inventory.html/);

        await expect(page.locator('.title')).toHaveText('Products');
    });

    // TC17 - Checkout with missing last name
    test('TC17 - Checkout with missing last name', async ({ page }) => {

        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        await page.locator('.shopping_cart_link').click();

        await page.locator('[data-test="checkout"]').click();

        await page.locator('[data-test="firstName"]').fill('John');

        await page.locator('[data-test="postalCode"]').fill('110001');

        await page.locator('[data-test="continue"]').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Last Name is required');
    });

    // TC18 - Checkout with missing postal code
    test('TC18 - Checkout with missing postal code', async ({ page }) => {

        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        await page.locator('.shopping_cart_link').click();

        await page.locator('[data-test="checkout"]').click();

        await page.locator('[data-test="firstName"]').fill('John');

        await page.locator('[data-test="lastName"]').fill('Tester');

        await page.locator('[data-test="continue"]').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Postal Code is required');
    });

    // TC19 - Cancel checkout and return to cart
    test('TC19 - Cancel checkout and return to cart', async ({ page }) => {

        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        await page.locator('.shopping_cart_link').click();

        await page.locator('[data-test="checkout"]').click();

        await page.locator('[data-test="firstName"]').fill('John');

        await page.locator('[data-test="lastName"]').fill('Tester');

        await page.locator('[data-test="postalCode"]').fill('110001');

        await page.locator('[data-test="cancel"]').click();

        await expect(page).toHaveURL(/cart.html/);

        await expect(page.locator('.cart_item')).toHaveCount(1);
    });

    // TC20 - Sort products Z to A
    test('TC20 - Sort products by name Z to A', async ({ page }) => {

        await page.locator('[data-test="product-sort-container"]')
            .selectOption('za');

        const productNames = await page.locator('.inventory_item_name')
            .allTextContents();

        const sortedNames = [...productNames].sort((a, b) =>
            b.localeCompare(a)
        );

        expect(productNames).toEqual(sortedNames);
    });

    // TC21 - Sort products by price high to low
    test('TC21 - Sort products by price high to low', async ({ page }) => {

        await page.locator('[data-test="product-sort-container"]')
            .selectOption('hilo');

        const prices = await page.locator('.inventory_item_price')
            .allTextContents();

        const numericPrices = prices.map(price =>
            Number(price.replace('$', ''))
        );

        const sortedPrices = [...numericPrices].sort((a, b) => b - a);

        expect(numericPrices).toEqual(sortedPrices);
    });

    // TC22 - Logout and verify protected page access
    test('TC22 - Logout and verify inventory access is restricted', async ({ page }) => {

        await page.locator('#react-burger-menu-btn').click();

        await page.locator('[data-test="logout-sidebar-link"]').click();

        await expect(page).toHaveURL(BASE_URL + '/');

        await expect(page.locator('[data-test="login-button"]'))
            .toBeVisible();

        // Attempt to access inventory directly after logout
        await page.goto(BASE_URL + '/inventory.html');

        await expect(page).toHaveURL(BASE_URL + '/');
        await expect(page.locator('[data-test="login-button"]'))
            .toBeVisible();
    });

});
