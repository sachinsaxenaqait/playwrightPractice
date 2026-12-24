
class CartPage {
    constructor(page) {
        this.page = page;

        this.cartItems = page.locator('.cart_item');
        this.cartQuantity = page.locator('.cart_quantity');

        this.checkoutButton = page.locator('[data-test="checkout"]');

        this.continueShoppingButton = page.locator(
            '[data-test="continue-shopping"]'
        );
    }

    async getCartItemCount() {
        return await this.cartItems.count();
    }

    async getCartQuantities() {
        return await this.cartQuantity.allTextContents();
    }

    async removeProduct(product) {
        await this.page.locator(
            `[data-test="remove-${product}"]`
        ).click();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

module.exports = { CartPage };
