import { test, expect } from '../fixtures/merge.fixture';
import { Page, Locator } from '@playwright/test';
import { Departments } from '../enum/departments.enum';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';
import { Sort } from '../enum/sort.enum';


test('TC_04: Verify users can sort items by price', async ({
    loginAccount,
    homePage,
    shopPage,
    loginUser,

}) => {
    logger.info(`Pre-condition: User is logged in`);
    logger.info(`1. Open browser and go to https://demo.testarchitect.com/`);
    logger.info(`2. Login with valid credentials`);
    await loginAccount(loginUser);

    logger.info(`3. Go to Shop page`);
    await homePage.navigateTo(Link.SHOP);

    logger.info(`4. Switch view to list`);
    await shopPage.switchViewMode(`list`);

    logger.info(`5. Sort items by price(low to high / high to low)`);
    await shopPage.selectSortType(Sort.HIGH_TO_LOW);

    logger.info(`6. Verify the order of items`);
    const isSort= await shopPage.isPriceSortedHighToLow();
    expect.soft(isSort).toBeTruthy();

});
