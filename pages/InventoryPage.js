
class InventoryPage {
    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator('.title');
        this.products = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');

        this.sortDropdown = page.locator(
            '[data-test="product-sort-container"]'
        );

        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');

        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator(
            '[data-test="logout-sidebar-link"]'
        );

        this.productDetailsName = page.locator('.inventory_details_name');
        this.productDetailsImage = page.locator('.inventory_details_img');
        this.productDescription = page.locator('.inventory_details_desc');

        this.backToProductsButton = page.locator(
            '[data-test="back-to-products"]'
        );
    }

    async getProductCount() {
        return await this.products.count();
    }

    async addProductToCart(product) {
        await this.page.locator(
            `[data-test="add-to-cart-${product}"]`
        ).click();
    }

    async removeProductFromInventory(product) {
        await this.page.locator(
            `[data-test="remove-${product}"]`
        ).click();
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async sortProducts(sortOption) {
        await this.sortDropdown.selectOption(sortOption);
    }

    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    async getProductPrices() {
        return await this.productPrices.allTextContents();
    }

    async getCartCount() {
        if (await this.cartBadge.count() === 0) {
            return 0;
        }

        return Number(await this.cartBadge.textContent());
    }

    async openProductDetails(productIndex) {
        await this.page.locator(
            `[data-test="item-${productIndex}-title-link"]`
        ).click();
    }

    async clickBackToProducts() {
        await this.backToProductsButton.click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logoutLink.click();
    }
}

module.exports = { InventoryPage };
