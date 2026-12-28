
import {test, expect} from '../fixtures/base.fixture';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { CartPage } from '../pages/CartPage'
import { testData } from '../Utils/test-data';

test.describe('TC01-TC10: Core Functional Tests', () => {

    /*let loginPage;
    let inventoryPage;
    let cartPage;
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);
    });*/ // Commenting this code as using custom fixture now.....

    // TC01 - Valid Login
    test('TC01 - Login with valid credentials', async ({ page,loginPage,inventoryPage }) => {
        await loginPage.login(
            testData.users.standard,
            testData.password
        );

        await expect(page).toHaveURL(/inventory.html/);
        await expect(inventoryPage.pageTitle).toHaveText('Products');
    });

    // TC02 - Invalid Password
    test('TC02 - Login with invalid password', async ({ loginPage }) => {
        await loginPage.login(
            testData.users.standard,
            'wrong_password'
        );

        await expect(loginPage.errorMessage)
            .toContainText('Username and password do not match');
    });

    // TC03 - Empty Credentials
    test('TC03 - Login with empty credentials', async ({loginPage}) => {
        await loginPage.navigate();
        await loginPage.clickLogin();

        await expect(loginPage.errorMessage)
            .toContainText('Username is required');
    });

    // TC04 - Locked Out User
    test('TC04 - Login with locked out user', async ({loginPage}) => {
        await loginPage.login(
            testData.users.lockedOut,
            testData.password
        );

        await expect(loginPage.errorMessage)
            .toContainText('locked out');
    });

    // TC05 - Verify Inventory Products
    test('TC05 - Verify inventory products are displayed', async ({loginPage,inventoryPage}) => {
        await loginPage.login(
            testData.users.standard,
            testData.password
        );

        await expect(inventoryPage.products).toHaveCount(6);
        await expect(inventoryPage.products.first()).toBeVisible();
    });

    // TC06 - Sort Products Low to High
    test('TC06 - Sort products by price low to high', async ({loginPage,inventoryPage}) => {
        await loginPage.login(
            testData.users.standard,
            testData.password
        );

        await inventoryPage.sortProducts('lohi');

        const prices = await inventoryPage.getProductPrices();

        const numericPrices = prices.map(price =>
            Number(price.replace('$', ''))
        );

        const sortedPrices = [...numericPrices].sort(
            (a, b) => a - b
        );

        expect(numericPrices).toEqual(sortedPrices);
    });

    // TC07 - Add Product to Cart
    test('TC07 - Add product to cart', async ({loginPage,inventoryPage}) => {
        await loginPage.login(
            testData.users.standard,
            testData.password
        );

        await inventoryPage.addProductToCart('sauce-labs-backpack');

        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    // TC08 - Remove Product from Cart
    test('TC08 - Remove product from cart', async ({loginPage,inventoryPage, cartPage}) => {
        await loginPage.login(
            testData.users.standard,
            testData.password
        );

        await inventoryPage.addProductToCart('sauce-labs-backpack');
        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(1);

        await cartPage.removeProduct('sauce-labs-backpack');

        await expect(cartPage.cartItems).toHaveCount(0);
        await expect(inventoryPage.cartBadge).toHaveCount(0);
    });

    // TC09 - Checkout with Missing First Name
    test('TC09 - Checkout with missing first name', async ({loginPage,inventoryPage, cartPage,checkoutPage}) => {
        await loginPage.login(
            testData.users.standard,
            testData.password
        );

        await inventoryPage.addProductToCart('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.clickCheckout();

        await checkoutPage.enterCheckoutDetails(
            '',
            testData.checkout.lastName,
            testData.checkout.postalCode
        );

        await checkoutPage.continueCheckout();

        await expect(checkoutPage.errorMessage)
            .toContainText('First Name is required');
    });

    // TC10 - Successful Checkout
    test('TC10 - Complete successful checkout', async ({ page,loginPage,inventoryPage,cartPage,checkoutPage  }) => {
        await loginPage.login(
            testData.users.standard,
            testData.password
        );

        await inventoryPage.addProductToCart('sauce-labs-backpack');
        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(1);

        await cartPage.clickCheckout();

        await checkoutPage.enterCheckoutDetails(
            testData.checkout.firstName,
            testData.checkout.lastName,
            testData.checkout.postalCode
        );

        await checkoutPage.continueCheckout();

        await expect(page).toHaveURL(/checkout-step-two.html/);
        await expect(checkoutPage.checkoutItems).toHaveCount(1);

        await checkoutPage.finishCheckout();

        await expect(checkoutPage.completeHeader)
            .toHaveText('Thank you for your order!');

        await expect(page).toHaveURL(/checkout-complete.html/);
    });

});
