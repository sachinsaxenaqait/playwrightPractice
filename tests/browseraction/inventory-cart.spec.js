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

test.describe('TC11-TC14: Inventory and Cart Tests', () => {

    test.beforeEach(async ({ page }) => {
        await login(page);
    });

    // TC11 - Verify product details page
    test('TC11 - Verify product details page navigation', async ({ page }) => {

        await page.locator('[data-test="item-4-title-link"]').click();

        await expect(page).toHaveURL(/inventory-item.html/);

        await expect(page.locator('.inventory_details_name'))
            .toHaveText('Sauce Labs Backpack');

        await expect(page.locator('[data-test="back-to-products"]'))
            .toBeVisible();
    });

    // TC12 - Verify product image and description
    test('TC12 - Verify product image and description', async ({ page }) => {

        await page.locator('[data-test="item-4-title-link"]').click();

        const productImage = page.locator('.inventory_details_img');
        const productDescription = page.locator('.inventory_details_desc');

        await expect(productImage).toBeVisible();

        await expect(productImage).toHaveAttribute(
            'alt',
            'Sauce Labs Backpack'
        );

        await expect(productDescription).not.toBeEmpty();
    });

    // TC13 - Add multiple products to cart
    test('TC13 - Add multiple products to cart', async ({ page }) => {

        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

        await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

        await expect(page.locator('.shopping_cart_badge'))
            .toHaveText('3');

        await page.locator('.shopping_cart_link').click();

        await expect(page.locator('.cart_item')).toHaveCount(3);
    });

    // TC14 - Verify cart quantity after adding 3 products
    test('TC14 - Verify cart quantity for multiple products', async ({ page }) => {

        const products = [
            'sauce-labs-backpack',
            'sauce-labs-bike-light',
            'sauce-labs-bolt-t-shirt'
        ];

        for (const product of products) {
            await page.locator(`[data-test="add-to-cart-${product}"]`).click();
        }

        await expect(page.locator('.shopping_cart_badge'))
            .toHaveText('3');

        await page.locator('.shopping_cart_link').click();

        await expect(page.locator('.cart_item')).toHaveCount(3);

        await expect(page.locator('.cart_quantity'))
            .toHaveCount(3);
    });

});
