import { Page, Locator } from '@playwright/test'
import { logger } from '../utils/logger';
import { Billing } from '../types/billing.type';
import { BillingInput } from '../enum/billing.enum';
import { Product } from '../types/product.type';
import { homePage } from './home.page';
import { normalizePrice } from '../data/product.data';

export class checkoutPage extends homePage {

    readonly countryListCombobox: Locator;
    readonly countryOptions: Locator;
    readonly countrySearchInput: Locator;
    readonly productNameValues: Locator;
    readonly quantityValues: Locator;
    readonly priceTotalValues: Locator;
    readonly placeOrderBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.countryListCombobox = this.page.locator(`xpath=.//span[@id="select2-billing_country-container"]/..`);
        this.countrySearchInput = this.page.locator(`//input[@class="select2-search__field"]`);
        this.countryOptions = this.page.locator(`xpath=.//li[@class="select2-results__option"]`);
        this.productNameValues = this.page.locator(`xpath=.//td[@class="product-name"]`);
        this.quantityValues = this.page.locator(`xpath=.//strong[@class="product-quantity"]`);
        this.priceTotalValues = this.page.locator(`xpath=.//td[@class="product-total"]`);
        this.placeOrderBtn = this.page.locator(`xpath=//button[@id="place_order"]`);
    }

    getBillingInput(value: string): Locator {
        return this.page.locator(`xpath=//input[@id="${value}"]`);

    }

    getBillingError(value: string): Locator {
        return this.page.locator(`xpath=//li[@data-id="${value}"]`);
    }

    async isBillingErrorDisplay(value: string):Promise<boolean> {
        return await this.getBillingError(`${value}`).isVisible();
    }

    async selectOptionCountryList(option: string): Promise<void> {
        await this.countryListCombobox.click();
        await this.countrySearchInput.fill(`${option}`);
        await this.countrySearchInput.press(`Enter`);
    }

    async fillBillingInfo(billing: Billing): Promise<void> {
        logger.info(`Fill billing infomation`);
        await this.getBillingInput(BillingInput.FIRST_NAME).fill(billing.firstName);
        await this.getBillingInput(BillingInput.LAST_NAME).fill(billing.lastName);
        await this.getBillingInput(BillingInput.ADDRESS).fill(billing.address);
        await this.getBillingInput(BillingInput.CITY).fill(billing.city);
        await this.getBillingInput(BillingInput.PHONE).fill(billing.phoneNumber);
        await this.getBillingInput(BillingInput.EMAIL).fill(billing.email);
        await this.selectOptionCountryList(billing.country);
    }

    async clearBillingInfo(): Promise<void> {
        logger.info(`Clear billing infomation`);
        await this.getBillingInput(BillingInput.FIRST_NAME).clear();
        await this.getBillingInput(BillingInput.LAST_NAME).clear();
        await this.getBillingInput(BillingInput.ADDRESS).clear();
        await this.getBillingInput(BillingInput.CITY).clear()
        await this.getBillingInput(BillingInput.PHONE).clear();
        await this.getBillingInput(BillingInput.EMAIL).clear();
    }


    getPaymentMethod(value: string): Locator {
        return this.page.locator(`//input[@id="payment_method${value}"]`);
    }

    async selectPaymentMethod(payment: string): Promise<void> {
        logger.info(`Select payment method`);

        switch (payment.toLowerCase()) {
            case 'direct bank transfer':
                await this.getPaymentMethod(`_bacs`).check();
                break;

            case 'check payments':
                await this.getPaymentMethod(`_cheque`).check();
                break;

            case 'cash on delivery':
                await this.getPaymentMethod(`_cod`).check();
                break;

            default:
                logger.error(`Payment '${payment}' is not supported`);
        }

    }

    async getProductsInfoInCheckout(): Promise<Product[]> {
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

        logger.info("Product info on Check Out page:");
        // products.forEach((product, index) => {
        //     const line = Object.values(product).join(" | ");
        //     console.log(`Product ${index + 1}: ${line}`);
        // });
        console.table(products);

        return products;
    }

    async navigateToPlaceOrder(): Promise<void> {
        logger.info(`Navigate to Place Order`);
        await this.placeOrderBtn.click();
        await this.waitForPageLoad();
    }


}



