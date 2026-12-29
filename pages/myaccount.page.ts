import { Page, Locator } from '@playwright/test';
import { logger } from '../utils/logger';
import { homePage } from './home.page';
import { normalizePrice } from '../data/product.data';
import { Product } from '../types/product.type';

export class myAccountPage extends homePage {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginBtn: Locator;
    readonly registerInput: Locator;
    readonly registerBtn: Locator;
    readonly productNameValues: Locator;
    readonly quantityValues: Locator;
    readonly priceTotalValues: Locator;


    constructor(page: Page) {
        super(page);
        this.usernameInput = this.page.getByRole(`textbox`, { name: `username` });
        this.passwordInput = this.page.getByRole(`textbox`, { name: `password` });
        this.loginBtn = this.page.getByRole(`button`, { name: `Log in` });
        this.registerInput = this.page.getByRole(`textbox`, { name: `Email address *`, exact: true });
        this.registerBtn = this.page.getByRole(`button`, { name: `register` });
        this.productNameValues = this.page.locator(`xpath=//td[@class="woocommerce-table__product-name product-name"]`);
        this.quantityValues = this.page.locator(`xpath=//strong[@class="product-quantity"]`);
        this.priceTotalValues = this.page.locator(`xpath=//td[@class="woocommerce-table__product-total product-total"]`);
    };

    async registerUser(email: string): Promise<void> {
        logger.info(`Regiser new user with email ${email}`);
        await this.registerInput.fill(email);
        await this.registerBtn.click();
    };

    async loginUser(username: string, password: string): Promise<void> {
        logger.info(`Login user with username ${username} and ${password}`);
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    };

    async selectSideMenuItem(item: string): Promise<void> {
        logger.info(`Select ${item} on Side Menu`);
        await this.page.locator(`xpath=//nav[@class="woocommerce-MyAccount-navigation"]//a[contains(text(),"${item}")]`).click();
        await this.waitForPageLoad();
    };

    async getProductsInfoInOrderDetails(): Promise<Product[]> {

        const rows = this.productNameValues;
        const count = await rows.count();
        const products: Product[] = [];

        for (let i = 0; i < count; i++) {
            const nameValue = (await this.productNameValues.nth(i).innerText()).replace(/×.*/, '').trim();
            const quantityValue = Number((await this.quantityValues.nth(i).innerText()).replace(/\D/g, ''));
            const priceTotalValue = normalizePrice(await this.priceTotalValues.nth(i).innerText());
            const priceValue = priceTotalValue / quantityValue;

            products.push({
                productname: nameValue.toLowerCase(),
                quantity: quantityValue,
                price: priceValue,
                subtotal: priceTotalValue,
            });
        }

        logger.info("Product info on Order details");
        console.table(products);

        return products;
    }

    async selectOrder(orderNumber: string): Promise<void> {
        await this.page.locator(`xpath=//div[@class="woocommerce-MyAccount-content"]//a[contains(text(),"${orderNumber}")]`).click();
        // await this.page.locator(`xpath=//a[contains(text(),"${orderNumber}")]/../..//a[@class="woocommerce-button button view"]`).click();
        await this.page.locator(`xpath=//mark[@class="order-number"]`).waitFor({state:'visible'});
    }

}