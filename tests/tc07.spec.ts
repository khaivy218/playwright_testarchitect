import { test, expect } from '../fixtures/merge.fixture';
import { Page, Locator } from '@playwright/test';
import { Departments } from '../enum/departments.enum';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';
import { BILLING } from '../data/billing.data';
import { BillingInput } from '../enum/billing.enum';


test('TC_05: Verify orders appear in order history', async ({
    loginAccount,
    homePage,
    shopPage,
    checkoutPage,
    orderStatusPage,
    loginUser,
    billing,

}) => {
    logger.info(`Pre-condition: User is at checkout`);
    await homePage.navigateTo(Link.SHOP);
    await shopPage.addRandomItems(1);
    await shopPage.navigateToCheckout();

    logger.info(`1. Leave mandatory fields (address, payment info) blank`);
    await checkoutPage.clearBillingInfo();

    logger.info(`2. Click 'Confirm Order'`);
    await checkoutPage.navigateToPlaceOrder();

    logger.info(`3. Verify error messages`);
    const firstnameError = checkoutPage.getBillingError(BillingInput.FIRST_NAME);
    const lastnameError = checkoutPage.getBillingError(BillingInput.LAST_NAME);
    const addressError = checkoutPage.getBillingError(BillingInput.ADDRESS);
    const cityError = checkoutPage.getBillingError(BillingInput.CITY);
    const zipcodeError = checkoutPage.getBillingError(BillingInput.ZIPCODE);
    const phoneError = checkoutPage.getBillingError(BillingInput.PHONE);
    const emailError = checkoutPage.getBillingError(BillingInput.EMAIL);

    const errors = [firstnameError, lastnameError, addressError, cityError, zipcodeError, phoneError, emailError];

    for (const error of errors) {
        await expect.soft(error).toBeVisible();
    }

});
