import { test, expect } from '../fixtures/merge.fixture';
import { Page, Locator } from '@playwright/test';
import { Departments } from '../enum/departments.enum';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';
import { Product } from '../types/product.type';
import { Sort } from '../enum/sort.enum';
import { cartPage } from '../pages/cart.page';



test('has title', async ({ 
    shopPage, 
    registerAccount, 
    loginAccount,
    loginUser,
    myAccountPage,
    cartPage,
    page,

}) => {

    //vyoindmp@sharklasers.com
    //123456

    await shopPage.navigateTo(Link.SHOP);
    await shopPage.addRandomItems(1);
    await shopPage.navigateToCart();
    await cartPage.adjustQuantity(`plus`,4);
    await cartPage.adjustQuantity(`minus`,2);


    await page.waitForTimeout(5000);



});

