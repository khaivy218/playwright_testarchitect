import { test, expect } from '../fixtures/merge.fixture';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';

test('TC_02: Verify users can buy multiple item successfully', async ({
    loginAccount,
    homePage,
    shopPage,
    cartPage,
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

    logger.info(`4. Select multiple items and add to cart`);
    const itemsInfo = await shopPage.addRandomItems(3);

    logger.info(`5. Go to the cart and verify all selected items`);
    await shopPage.navigateToCart();
    const itemsInfoInCart = await cartPage.getProductsInfo();
    expect.soft(itemsInfo).toEqual(itemsInfoInCart);

    logger.info(`6. Proceed to checkout and confirm order`);
    await cartPage.navigateToCheckout();
    await checkoutPage.fillBillingInfo(billing);
    await checkoutPage.navigateToPlaceOrder();

    logger.info(`17. Verify Order status page displays`);
    const isStatus = await orderStatusPage.isSuccessMessageDisplay();
    expect.soft(isStatus).toBeTruthy();

    logger.info(`7. Verify order confirmation message`);
    const productDetailsInOrderStatus = await orderStatusPage.getProductsInfoInOrderStatus();
    expect.soft(productDetailsInOrderStatus).toEqual(itemsInfo);

});
