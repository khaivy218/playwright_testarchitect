import { test as base } from '@playwright/test';
import { mailPage } from '../service/mailPage';
import { homePage } from '../pages/home.page';
import { resetPasswordPage } from '../pages/resetpassword.page';
import { myAccountPage } from '../pages/myaccount.page';
import { productTypePage } from '../pages/producttype.page';
import { productDetailPage } from '../pages/productdetail.page';
import { cartPage } from '../pages/cart.page';
import { checkoutPage } from '../pages/checkout.page'
import { orderStatusPage } from '../pages/orderstatus.page'
import { shopPage } from '../pages/shop.page';


type pageFixture = {
    mailPage: mailPage;
    homePage: homePage;
    myAccountPage: myAccountPage;
    productTypePage: productTypePage;
    productDetailPage: productDetailPage;
    resetPasswordPage: resetPasswordPage;
    cartPage: cartPage;
    checkoutPage: checkoutPage;
    orderStatusPage: orderStatusPage;
    shopPage: shopPage;
}

export const test = base.extend<pageFixture>({

    homePage: async ({ page }, use) => {
        await use(new homePage(page));
    },

    myAccountPage: async ({ page }, use) => {
        await use(new myAccountPage(page));
    },

    productTypePage: async ({ page }, use) => {
        await use(new productTypePage(page));
    },

    productDetailPage: async ({ page }, use) => {
        await use(new productDetailPage(page));
    },

    resetPasswordPage: async ({ page }, use) => {
        await use(new resetPasswordPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new cartPage(page));
    },

    checkoutPage: async ({ page }, use) => {
        await use(new checkoutPage(page));
    },

    orderStatusPage: async ({ page }, use) => {
        await use(new orderStatusPage(page));
    },

    shopPage: async ({ page }, use) => {
        await use(new shopPage(page));
    },



});

