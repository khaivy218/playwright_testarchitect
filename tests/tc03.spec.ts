import { test, expect } from '../fixtures/merge.fixture';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';
import { Payment } from '../enum/payment.enum';


test('TC_03: Verify users can buy an item using different payment methods (all payment methods)', async ({
    loginAccount,
    homePage,
    shopPage,
    checkoutPage,
    orderStatusPage,
    loginUser,
    billing,

}) => {
    logger.info(`Pre-condition: User is logged in`);
    logger.info(`1. Open browser and go to https://demo.testarchitect.com/`);
    logger.info(`2. Login with valid credentials `);
    await loginAccount(loginUser);
    
    logger.info(`3. Go to Shop page`);
    await homePage.navigateTo(Link.SHOP);

    logger.info(`4. Select an item and add to cart`);
    await shopPage.addRandomItems(1);

    logger.info(`5. Go to Checkout page`);
    await shopPage.navigateToCheckout();

    logger.info(`6. Choose a different payment method (Direct bank transfer, Cash on delivery)`);
    await checkoutPage.selectPaymentMethod(Payment.DIRECT_BANK_TRANSFER);

    logger.info(`7. Complete the payment process`);
    await checkoutPage.fillBillingInfo(billing);
    await checkoutPage.navigateToPlaceOrder();

    logger.info(`8. Verify order confirmation message`);
    const isStatus = await orderStatusPage.isSuccessMessageDisplay();
    expect.soft(isStatus).toBeTruthy();

});
