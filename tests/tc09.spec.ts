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
    checkoutPage,
    orderStatusPage,
    loginUser,
    cartPage

}) => {
    logger.info(`Pre-condition: User added the items into cart`);
    logger.info(`1. Open browser and go to https://demo.testarchitect.com/`);
    logger.info(`2. Login with valid credentials `);
    await loginAccount(loginUser);

    logger.info(`3. Go to Shop page`);
    await homePage.navigateTo(Link.SHOP);

    logger.info(`4. Add a product`);
    const itemInfo = await shopPage.addRandomItems(1);
    const itemQuantity = itemInfo[0].quantity;

    logger.info(`5. Go to the cart`);
    await shopPage.navigateToCart();

    logger.info(`6. Verify quantity of added product`);
    const itemInfoInCart = (await cartPage.getProductsInfo())[0];
    expect.soft(itemInfoInCart.quantity).toEqual(itemQuantity);

    logger.info(`7. Click on Plus(+) button`);
    const plusNumber = 1;
    await cartPage.adjustQuantity(`plus`, plusNumber);

    logger.info(`8. Verify quantity of product and SUB TOTAL price`);
    let newQuantityNumber = itemInfoInCart.quantity + plusNumber;
    const itemInfoInCart2 = (await cartPage.getProductsInfo())[0];
    expect.soft(itemInfoInCart2.quantity).toEqual(newQuantityNumber);
    expect.soft(itemInfoInCart2.subtotal).toEqual(itemInfoInCart.price * newQuantityNumber);

    logger.info(`9. Enter 4 into quantity textbox then click on UPDATE CART button`);
    const newQuantityInput = 4;
    await cartPage.adjustQuantity(`input`, newQuantityInput);

    logger.info(`10. Verify quantity of product is 4 and SUB TOTAL price`);
    const itemInfoInCart3 = (await cartPage.getProductsInfo())[0];
    expect.soft(itemInfoInCart3.quantity).toEqual(newQuantityInput);
    expect.soft(itemInfoInCart3.subtotal).toEqual(itemInfoInCart.price * newQuantityInput);

    logger.info(`11. Click on Minus(-) button`);
    const minusNumber = 1;
    await cartPage.adjustQuantity(`minus`, minusNumber);

    logger.info(`12. Verify quantity of product and SUB TOTAL price`);
    newQuantityNumber = itemInfoInCart3.quantity - minusNumber;
    const itemInfoInCart4 = (await cartPage.getProductsInfo())[0];
    expect.soft(itemInfoInCart4.quantity).toEqual(newQuantityNumber);
    expect.soft(itemInfoInCart4.subtotal).toEqual(itemInfoInCart.price * newQuantityNumber);
    await cartPage.removeProducts();

});
