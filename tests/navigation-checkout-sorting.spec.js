
import {test, expect} from '../fixtures/base.fixture';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { CartPage } from '../pages/CartPage'
import { testData } from '../Utils/test-data';

test.describe('TC15-TC22: Navigation, Checkout and Sorting', () => {

    /*let loginPage;
    let inventoryPage;
    let cartPage;
    let checkoutPage;*/

    test.beforeEach(async ({ loginPage }) => {
        /*loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);*/

        await loginPage.login(
            testData.users.standard,
            testData.password
        );
    });

    // TC15 - Cart Persistence
    test('TC15 - Verify cart persists after navigation', async ({inventoryPage,cartPage}) => {

        await inventoryPage.addProductToCart('sauce-labs-backpack');
        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(1);

        await cartPage.continueShopping();

        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    // TC16 - Continue Shopping
    test('TC16 - Verify Continue Shopping button', async ({page,inventoryPage,cartPage}) => {

        await inventoryPage.openCart();
        await cartPage.continueShopping();

        await expect(page).toHaveURL(/inventory.html/);
        await expect(inventoryPage.pageTitle).toHaveText('Products');
    });

    // TC17 - Missing Last Name
    test('TC17 - Checkout with missing last name', async ({inventoryPage,cartPage, checkoutPage}) => {

        await inventoryPage.addProductToCart('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.clickCheckout();

        await checkoutPage.enterCheckoutDetails(
            testData.checkout.firstName,
            '',
            testData.checkout.postalCode
        );

        await checkoutPage.continueCheckout();

        await expect(checkoutPage.errorMessage)
            .toContainText('Last Name is required');
    });

    // TC18 - Missing Postal Code
    test('TC18 - Checkout with missing postal code', async ({inventoryPage,cartPage,checkoutPage}) => {

        await inventoryPage.addProductToCart('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.clickCheckout();

        await checkoutPage.enterCheckoutDetails(
            testData.checkout.firstName,
            testData.checkout.lastName,
            ''
        );

        await checkoutPage.continueCheckout();

        await expect(checkoutPage.errorMessage)
            .toContainText('Postal Code is required');
    });

    // TC19 - Cancel Checkout
    test('TC19 - Cancel checkout and return to cart', async ({page,inventoryPage,cartPage, checkoutPage}) => {

        await inventoryPage.addProductToCart('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.clickCheckout();

        await checkoutPage.enterCheckoutDetails(
            testData.checkout.firstName,
            testData.checkout.lastName,
            testData.checkout.postalCode
        );

        await checkoutPage.cancelCheckout();

        await expect(page).toHaveURL(/cart.html/);
        await expect(cartPage.cartItems).toHaveCount(1);
    });

    // TC20 - Sort Z to A
    test('TC20 - Sort products by name Z to A', async ({inventoryPage}) => {

        await inventoryPage.sortProducts('za');

        const productNames = await inventoryPage.getProductNames();

        const sortedNames = [...productNames].sort(
            (a, b) => b.localeCompare(a)
        );

        expect(productNames).toEqual(sortedNames);
    });

    // TC21 - Sort Price High to Low
    test('TC21 - Sort products by price high to low', async ({inventoryPage}) => {

        await inventoryPage.sortProducts('hilo');

        const prices = await inventoryPage.getProductPrices();

        const numericPrices = prices.map(price =>
            Number(price.replace('$', ''))
        );

        const sortedPrices = [...numericPrices].sort(
            (a, b) => b - a
        );

        expect(numericPrices).toEqual(sortedPrices);
    });

    // TC22 - Logout and Protected Page Access
    test('TC22 - Logout and verify inventory access is restricted', async ({page,inventoryPage, loginPage}) => {

        await inventoryPage.logout();

        await expect(page).toHaveURL(/\/$/);

        await expect(loginPage.loginButton).toBeVisible();

        await page.goto(testData.baseURL + '/inventory.html');

        await expect(page).toHaveURL(/\/$/);
        await expect(loginPage.loginButton).toBeVisible();
    });

});
