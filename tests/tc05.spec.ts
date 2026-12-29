import { test, expect } from '../fixtures/merge.fixture';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';


test('TC_05: Verify orders appear in order history', async ({
    loginAccount,
    placeOrder,
    myAccountPage,
    loginUser,
    billing,

}) => {

    logger.info(`Pre-condition: User has placed 02 orders`);
    await loginAccount(loginUser);
    const productOrder1 = await placeOrder(1, billing);
    const productOrder2 = await placeOrder(1, billing);

    logger.info(`1. Go to My Account page`);
    await myAccountPage.navigateTo(Link.MYACCOUNT);

    logger.info(`2. Click on Orders in left navigation`);
    await myAccountPage.selectSideMenuItem("Order");

    logger.info(`3. Verify order details`);
    await myAccountPage.selectSideMenuItem("Order");
    await myAccountPage.selectOrder(productOrder1.ordernumber);
    const orderDetail1 = await myAccountPage.getProductsInfoInOrderDetails();
    expect.soft(orderDetail1).toEqual(productOrder1.products);

    await myAccountPage.selectSideMenuItem("Order");
    await myAccountPage.selectOrder(productOrder2.ordernumber);
    const orderDetail2 = await myAccountPage.getProductsInfoInOrderDetails();
    expect.soft(orderDetail2).toEqual(productOrder2.products);


});
