import { test as base } from './page.fixture';
import { User } from '../types/user.type';
import { Billing } from '../types/billing.type';
import { Product } from '../types/product.type';
import { openNewTab } from '../utils/helper';
import { resetPasswordPage } from '../pages/resetpassword.page';
import { myAccountPage } from '../pages/myaccount.page';
import { mailPage } from '../service/mailPage';
import { Link } from '../enum/links.enum';
import { Order } from '../types/order.type';



type actionFixture = {
    registerAccount: (user: User) => Promise<void>;
    loginAccount: (user: User) => Promise<void>;
    placeOrder: (numberOfItems: number, billing: Billing) => Promise<Order>;
}

export const test = base.extend<actionFixture>({

    registerAccount: async ({ page }, use) => {

        await use(async (user): Promise<void> => {

            const guerrillaPage = new mailPage(page);

            await guerrillaPage.navigateTo();

            const registeremail = await guerrillaPage.setEmail(user.username);

            //open new tab 
            const tab1 = await openNewTab(page);

            const createUserPage = new myAccountPage(tab1);

            await createUserPage.navigateTo(Link.MYACCOUNT);

            await createUserPage.registerUser(registeremail);

            await page.bringToFront();

            await guerrillaPage.selectMail();

            //open new tab with validation link
            const tab2 = await guerrillaPage.openValidationLink();

            const resetPwPage = new resetPasswordPage(tab2);

            await resetPwPage.setNewPassword(user.password);

            await tab1.close();

            await tab2.close();

        });

    },

    loginAccount: async ({ page }, use) => {
        await use(async (user): Promise<void> => {
            const loginPage = new myAccountPage(page);
            await loginPage.navigateTo(Link.MYACCOUNT);
            await loginPage.loginUser(user.username, user.password);
        });

    },

    placeOrder: async ({
        homePage,
        shopPage,
        cartPage,
        checkoutPage,
        orderStatusPage,
        page,
    }, use) => {
        await use(async (numberOfItems, billing): Promise<Order> => {

            await homePage.navigateTo(Link.SHOP);

            await shopPage.addRandomItems(numberOfItems);

            await shopPage.navigateToCart();

            await cartPage.navigateToCheckout();

            await checkoutPage.fillBillingInfo(billing);

            await checkoutPage.navigateToPlaceOrder();

            const ordernumber: string = await orderStatusPage.getOrderNumber();
            const products: Product[] = await orderStatusPage.getProductsInfoInOrderStatus();

            const order: Order = {
                ordernumber: ordernumber,
                products: products,
            };
            
            return order;
        });
    },

});

