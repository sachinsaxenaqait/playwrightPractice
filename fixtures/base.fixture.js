import {test as base, expect} from '@playwright/test'

import {CartPage} from '../pages/CartPage'
import {LoginPage} from '../pages/LoginPage'
import {InventoryPage} from '../pages/InventoryPage'
import {CheckoutPage} from '../pages/CheckoutPage'

const test = base.extend({

    loginPage: async ({page},use)=>{
        const loginPage = new LoginPage(page);
        await use(loginPage);

    },

    cartPage: async({page},use)=>{
        const cartPage = new CartPage(page);
        await use(cartPage);

    },

    inventoryPage: async({page},use)=>{
        const inventoryPage = new InventoryPage(page);
        await use(inventoryPage);

    },

    checkoutPage: async({page},use)=>{

        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    }
})

module.exports = {test, expect}