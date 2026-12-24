import { test, expect } from '@playwright/test'

test.beforeEach('Login Authentication', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByText('Login').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})

test('Verify successful Add to cart', async ({ page }) => {

    await page.locator('[data-test="item-4-title-link"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0)
    await page.locator('[data-test="add-to-cart"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
    await page.locator('[data-test="back-to-products"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2')
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('3')
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="item-4-title-link"]').click();
    await page.locator('[data-test="remove"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2')
})

test('Verify the successful checkout', async ({ page }) => {

    await page.locator('[data-test="secondary-header"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="item-0-title-link"]').click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').click();
    await page.locator('[data-test="firstName"]').fill('Test Fname');
    await page.locator('[data-test="firstName"]').press('Tab');
    await page.locator('[data-test="lastName"]').fill('Test Lname');
    await page.locator('[data-test="lastName"]').press('Tab');
    await page.locator('[data-test="postalCode"]').fill('222222');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!')
    const downloadPromise = page.waitForEvent('download');
    await page.locator('[data-test="generate-pdf-order"]').click();
    const download = await downloadPromise;
    await page.locator('[data-test="checkout-complete-container"]').click();
    
})
