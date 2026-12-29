import { test, expect } from '../fixtures/merge.fixture';
import { Departments } from '../enum/departments.enum';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';


test('TC_01: Verify users can buy an item successfully', async ({
    registerAccount,
    loginAccount,
    myAccountPage,
    productTypePage,
    productDetailPage,
    cartPage,
    checkoutPage,
    orderStatusPage,
    registerUser,
    billing

}) => {
        registerUser = {
        username: "vyoindmp@sharklasers.com",
        password: "123456"
    }
    logger.info(`Pre-condition: Register a valid account`);
    await registerAccount(registerUser);

    logger.info(`1. Open browser and go to https://demo.testarchitect.com/`);
    logger.info(`2. Login with valid credentials`);
    await loginAccount(registerUser);

    logger.info(`3. Navigate to All departments section`);
    logger.info(`4. Select Electronic Components & Supplie`);
    await myAccountPage.navigateToDeparment(Departments.ELECTRONIC_COMPONENT);

    logger.info(`5. Verify the items should be displayed as a grid`);
    await productTypePage.switchViewMode(`grid`);
    const noItemDescription = await productTypePage.getRandomItemDescription();
    expect.soft(noItemDescription).toBeTruthy();

    logger.info(`6. Switch view to list`);
    await productTypePage.switchViewMode(`list`);

    logger.info(`7. Verify the items should be displayed as a list`);
    const ItemDescription = await productTypePage.getRandomItemDescription();
    expect.soft(ItemDescription).toBeTruthy();

    logger.info(`8. Select any item randomly to purchase`);
    await productTypePage.selectRandomItem();

    logger.info(`9. Click 'Add to Cart'`);
    await productDetailPage.addItemToCart();
    const productDetails = await productDetailPage.getProductInfo();

    logger.info(`10. Go to the cart `);
    await cartPage.navigateToCart();
    const productDetailsInCart = await cartPage.getProductsInfo();

    logger.info(`11. Verify item details in mini content`);
    expect.soft(productDetailsInCart).toEqual(productDetails)

    logger.info(`12. Click on Checkout`);
    await cartPage.navigateToCheckout();

    logger.info(`13. Verify Checkbout page displays`);
    const isPage = await checkoutPage.isPageDisplay(Link.CHECKOUT);
    expect.soft(isPage).toBeTruthy();

    logger.info(`14. Verify item details in order`);
    const productDetailsInCheckout = await checkoutPage.getProductsInfoInCheckout();
    expect.soft(productDetailsInCheckout).toEqual(productDetailsInCart)

    logger.info(`15. Fill the billing details with default payment method`);
    await checkoutPage.fillBillingInfo(billing);

    logger.info(`16. Click on PLACE ORDER`);
    await checkoutPage.navigateToPlaceOrder();

    logger.info(`17. Verify Order status page displays`);
    const isStatus = await orderStatusPage.isSuccessMessageDisplay();
    expect.soft(isStatus).toBeTruthy();

    logger.info(`18. Verify the Order details with billing and item information`);
    const productDetailsInOrderStatus = await orderStatusPage.getProductsInfoInOrderStatus();
    expect.soft(productDetailsInOrderStatus).toEqual(productDetailsInCheckout);
    const isBillingAddress = await orderStatusPage.isBillingAddressMatched(billing);
    expect.soft(isBillingAddress).toBeTruthy();


});
