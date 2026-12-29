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
    loginUser
}) => {

    logger.info(`Pre-condition: User added the items into cart`);
    await homePage.navigateTo(Link.SHOP);
    const itemsInfo = await shopPage.addRandomItems(3);

    logger.info(`1. Open browser and go to https://demo.testarchitect.com/`);
    logger.info(`2. Login with valid credentials `);
    await loginAccount(loginUser);
    
    logger.info(`3. Go to Shopping cart page`);
    await homePage.navigateToCart();

    logger.info(`4. Verify items show in table`);
    const itemsInfoInCart = await cartPage.getProductsInfo();
    expect.soft(itemsInfoInCart).toEqual(itemsInfo);
    
    logger.info(`5. Click on Clear shopping cart`);
    await cartPage.removeProducts();
    
    logger.info(`6. Verify empty cart page displays`);
    const isEmptyMessage = await cartPage.isEmptyMessageDisplay();
    expect.soft(isEmptyMessage).toBeTruthy();

});
