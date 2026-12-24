
import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage'
import { CartPage } from '../pages/CartPage'
import { testData } from '../Utils/test-data';

test.describe('TC11-TC14: Inventory and Cart Tests', () => {

    let loginPage;
    let inventoryPage;
    let cartPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);

        await loginPage.login(
            testData.users.standard,
            testData.password
        );
    });

    // TC11 - Product Details
    test('TC11 - Verify product details page navigation', async ({ page }) => {

        await inventoryPage.openProductDetails(4);

        await expect(page).toHaveURL(/inventory-item.html/);

        await expect(inventoryPage.productDetailsName)
            .toHaveText('Sauce Labs Backpack');

        await expect(inventoryPage.backToProductsButton)
            .toBeVisible();
    });

    // TC12 - Product Image and Description
    test('TC12 - Verify product image and description', async () => {

        await inventoryPage.openProductDetails(4);

        await expect(inventoryPage.productDetailsImage)
            .toBeVisible();

        await expect(inventoryPage.productDetailsImage)
            .toHaveAttribute('alt', 'Sauce Labs Backpack');

        await expect(inventoryPage.productDescription)
            .not.toBeEmpty();
    });

    // TC13 - Add Multiple Products
    test('TC13 - Add multiple products to cart', async () => {

        await inventoryPage.addProductToCart('sauce-labs-backpack');
        await inventoryPage.addProductToCart('sauce-labs-bike-light');
        await inventoryPage.addProductToCart('sauce-labs-bolt-t-shirt');

        await expect(inventoryPage.cartBadge).toHaveText('3');

        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(3);
    });

    // TC14 - Verify Cart Quantity
    test('TC14 - Verify cart quantity for multiple products', async () => {

        for (const product of testData.products) {
            await inventoryPage.addProductToCart(product);
        }

        await expect(inventoryPage.cartBadge).toHaveText('3');

        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(3);
        await expect(cartPage.cartQuantity).toHaveCount(3);
    });

});
