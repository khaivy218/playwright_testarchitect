import { Page, Locator } from '@playwright/test'
import { logger } from '../utils/logger';
import { Billing } from '../types/billing.type';
import { Product } from '../types/product.type';
import { homePage } from './home.page';
import { normalizePrice } from '../data/product.data';


export class orderStatusPage extends homePage {

    readonly successMessage: Locator;
    readonly productNameValues: Locator;
    readonly quantityValues: Locator;
    readonly priceTotalValues: Locator;
    readonly billingAddress: Locator;
    readonly orderNumberTxt: Locator;

    constructor(page: Page) {
        super(page);
        this.successMessage = this.page.locator(`xpath=//p[@class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"]`);
        this.productNameValues = this.page.locator(`xpath=//td[@class="woocommerce-table__product-name product-name"]`);
        this.quantityValues = this.page.locator(`xpath=//strong[@class="product-quantity"]`);
        this.priceTotalValues = this.page.locator(`xpath=//td[@class="woocommerce-table__product-total product-total"]`);
        this.billingAddress = this.page.locator(`xpath=//section[@class="woocommerce-customer-details"]/address`);
        this.orderNumberTxt = this.page.locator(`xpath=//li[@class="woocommerce-order-overview__order order"]//strong`);

    }

    async isSuccessMessageDisplay(): Promise<boolean> {
        logger.info(`Verify Success Message displays `)
        await this.successMessage.waitFor({ state: 'visible' });
        return await this.successMessage.isVisible();
    }

    async getProductsInfoInOrderStatus(): Promise<Product[]> {
        await this.successMessage.waitFor({ state: 'visible' })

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

        logger.info("Product info on Order Status page:");
        // products.forEach((product, index) => {
        //     const line = Object.values(product).join(" | ");
        //     console.log(`Product ${index + 1}: ${line}`);
        // });
        console.table(products);

        return products;
    }

    async getOrderNumber(): Promise<string> {
        return await this.orderNumberTxt.innerText();
    }

    async isBillingAddressMatched(billing: Billing): Promise<boolean> {
        logger.info(`Verify Billing Address is matched`);
        const addressText = await this.billingAddress.innerText();
        return (
            addressText.includes(`${billing.fullName}`) &&
            addressText.includes(billing.address) &&
            addressText.includes(billing.city) &&
            addressText.includes(billing.country) &&
            addressText.includes(billing.phoneNumber) &&
            addressText.includes(billing.email)
        );
    }



}