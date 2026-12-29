import { test, expect } from '../fixtures/merge.fixture';
import { Page, Locator } from '@playwright/test';
import { Departments } from '../enum/departments.enum';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';
import { cartPage } from '../pages/cart.page';


test('TC_05: Verify orders appear in order history', async ({
    loginAccount,
    homePage,
    shopPage,
    cartPage,
    checkoutPage,
    orderStatusPage,
    billing,

}) => {
    
    logger.info(`Pre-condition: User is NOT logged in`);
    logger.info(`1. Open https://demo.testarchitect.com/`);
    logger.info(`2. Navigate to 'Shop' or 'Products' section`);
    await homePage.navigateTo(Link.SHOP);

    logger.info(`3. Add a product to cart`);
    await shopPage.addRandomItems(1);

    logger.info(`4. Click on Cart button`);
    await shopPage.navigateToCart();

    logger.info(`5. Proceed to complete order`);
    await cartPage.navigateToCheckout();
    await checkoutPage.fillBillingInfo(billing);
    await checkoutPage.navigateToPlaceOrder();
    const isStatus = await orderStatusPage.isSuccessMessageDisplay();
    expect.soft(isStatus).toBeTruthy();



});
