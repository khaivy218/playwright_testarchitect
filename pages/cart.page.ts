import { Page, Locator } from '@playwright/test'
import { logger } from '../utils/logger';
import { Product } from '../types/product.type';
import { homePage } from './home.page';
import { normalizePrice } from '../data/product.data';

export class cartPage extends homePage {

    readonly checkoutBtn: Locator;
    readonly priceValues: Locator;
    readonly productNameValues: Locator;
    readonly quantityInputs: Locator;
    readonly priceTotalValues: Locator;
    readonly removeBtns: Locator;
    readonly emptyMessage: Locator;
    readonly cartLoadingSpinner: Locator;


    constructor(page: Page) {
        super(page);
        this.checkoutBtn = this.page.locator(`xpath=.//div[@class="wc-proceed-to-checkout"]`);
        this.priceValues = this.page.locator(`xpath=.//td[@class="product-price"]//span[@class="woocommerce-Price-amount amount"]`);
        this.quantityInputs = this.page.locator(`xpath=.//input[@type="number"]`);
        this.productNameValues = this.page.locator(`xpath=.//a[@class="product-title"]`);
        this.priceTotalValues = this.page.locator(`xpath=.//td[@class="product-subtotal"]//span[@class="woocommerce-Price-amount amount"]`)
        this.removeBtns = this.page.locator(`xpath=//a[@class="remove-item text-underline"]`);
        this.emptyMessage = this.page.locator(`xpath=//div[@class="cart-empty empty-cart-block"]`);
        this.cartLoadingSpinner = this.page.locator(`xpath=//form[@class="woocommerce-cart-form processing"]`);
    }

    async getProductsInfo(): Promise<Product[]> {
        const count = await this.productNameValues.count();
        const products: Product[] = [];
        for (let i = 0; i < count; i++) {
            const nameValue = (await this.productNameValues.nth(i).innerText()).trim();
            const quantityValue = Number(await this.quantityInputs.nth(i).inputValue());
            const priceValue = normalizePrice(await this.priceValues.nth(i).innerText());

            products.push({
                productname: nameValue.toLowerCase(),
                quantity: quantityValue,
                price: priceValue,
                subtotal: priceValue * quantityValue,
            });
        }

        logger.info("Get products info on Cart page:");
        // products.forEach((product, index) => {
        //     const line = Object.values(product).join(" | ");
        //     console.log(`Product ${index + 1}: ${line}`);
        // });
        console.table(products);

        return products;
    }

    async removeProducts(): Promise<void> {
        logger.info("Remove producsts on Cart page:");
        while (await this.productNameValues.nth(0).isVisible()) {
            const nameValue = await this.productNameValues.nth(0).innerText();
            await this.removeBtns.nth(0).click();
            await this.page.locator(`xpath=//div[@class="woocommerce-message" and contains(text(),"${nameValue}")]`).waitFor({ state: 'visible' });
        }
        await this.emptyMessage.waitFor({ state: 'visible' });
    }


    async isEmptyMessageDisplay(): Promise<boolean> {
        return await this.emptyMessage.isVisible();
    }

    async navigateToCheckout(): Promise<void> {
        logger.info(`Navigates to Check Out page`)
        await this.checkoutBtn.click();
        await this.waitForPageLoad();
    }

    //a[contains(text(),"Bose SoundLink Mini")]/../../..//span[@class="plus"]
    async adjustQuantity(buttonOrInput: string, number: number): Promise<void> {
        if (buttonOrInput === `minus` || buttonOrInput === `plus`) {
            for (let i = 1; i <= number; i++) {
                await this.page.locator(`xpath=//span[@class="${buttonOrInput}"]`).click();
                await this.cartLoadingSpinner.waitFor({ state: 'visible' });
                await this.cartLoadingSpinner.waitFor({ state: 'hidden' });
            }
        } else if (buttonOrInput === `input`) {
            await this.page.locator(`xpath=.//input[@type="number"]`).fill(`${number}`);
            await this.page.locator(`xpath=.//input[@type="number"]`).press(`Enter`);
            await this.cartLoadingSpinner.waitFor({ state: 'visible' });
            await this.cartLoadingSpinner.waitFor({ state: 'hidden' });
        }
        else {
            logger.error(`No ${buttonOrInput} button/input in Cart page`);
        }

    }

}