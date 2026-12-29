import { test, expect } from '../fixtures/merge.fixture';
import { logger } from '../utils/logger';
import { Link } from '../enum/links.enum';
import { createReview } from '../data/review.data';


test('TC_05: Verify orders appear in order history', async ({
    loginAccount,
    homePage,
    shopPage,
    productDetailPage,
    loginUser

}) => {
    logger.info(`Pre-condition: User is logged in`);
    logger.info(`1. Open browser and go to https://demo.testarchitect.com/`);
    logger.info(`2. Login with valid credentials`);
    await loginAccount(loginUser);

    logger.info(`3. Go to Shop page`);
    await homePage.navigateTo(Link.SHOP);

    logger.info(`4. Click on a product to view detail`);
    await shopPage.selectRandomItem();

    logger.info(`5. Scroll down then click on REVIEWS tab`);
    logger.info(`6. Submit a review`);
    const reviewpost = createReview();
    await productDetailPage.writeReview(`3`,reviewpost);

    logger.info(`7. Verify new review`);
    const isReview = await productDetailPage.isReviewPostDisplay(reviewpost);
    expect.soft(isReview).toBeTruthy();


});
