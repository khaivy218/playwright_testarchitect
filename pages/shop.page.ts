import { Page, Locator } from '@playwright/test';
import { logger } from '../utils/logger';
import { homePage } from './home.page';
import { Product } from '../types/product.type';
import { getRandomIndex, } from '../utils/helper';
import { normalizePrice } from '../data/product.data';

export class shopPage extends homePage {

    readonly productItems: Locator;
    readonly descriptionItems: Locator;
    readonly allNameItems: Locator;
    readonly allAddToCartBtns: Locator;
    readonly allPrices: Locator;
    readonly productAddedBanner: Locator;
    readonly sortCombobox: Locator;
    readonly loadSpinner: Locator;

    readonly itemsLocator: string;
    readonly salePricesLocator: string;
    readonly pricesLocator: string;

    constructor(page: Page) {
        super(page);
        this.productItems = this.page.locator(`xpath=.//div[@class="content-product "]//h2[@class="product-title"]`);
        this.descriptionItems = this.page.locator(`xpath=.//div[@class="content-product "]//div[@class="product-excerpt"]`)
        this.allNameItems = this.page.locator(`xpath=//h2[@class="product-title"]`);
        this.allPrices = this.page.locator(``);
        this.allAddToCartBtns = this.page.locator(`xpath=//div[@class="text-center product-details"]//a[contains(@class,"button product_type_simple add_to_cart_button ajax_add_to_cart")]`);
        this.productAddedBanner = this.page.locator(`xpath=.//div[@data-type="success"]`);
        this.sortCombobox = this.page.locator(`xpath=//select[@name="orderby"]`);
        this.loadSpinner = this.page.locator(`xpath=//div[@class="et-loader product-ajax loading"]`);

        this.itemsLocator = `(//div[contains(@class,"content-product")])`;
        this.salePricesLocator = `//span[@class="price"]//ins`;
        this.pricesLocator = `//span[@class="price"]//bdi`;
    };

    async switchViewMode(mode: string): Promise<void> {

        if (await this.page.locator(`xpath=//div[@class="switch-${mode} switcher-active"]`).isVisible()) {
            logger.info(`Page is in ${mode} view`)
        }
        else if (mode == `list` || mode == `grid`) {
            logger.info(`Switch ${mode} view`);
            await this.page.locator(`xpath=//div[contains(@class,"switch-${mode}")]`).click();
            await this.loadSpinner.waitFor({ state: 'hidden' });
        }
    }

    async selectRandomItem(): Promise<void> {
        logger.info(`Select random item`);
        const randomIndex = await getRandomIndex(this.productItems);
        const randomItem = this.productItems.nth(randomIndex);
        randomItem.click();
        await this.waitForPageLoad();
    }

    async getRandomItemDescription(): Promise<Locator> {
        const randomIndex = await getRandomIndex(this.descriptionItems);
        const randomItem = this.descriptionItems.nth(randomIndex);
        return randomItem;
    };

    async isListView(): Promise<boolean> {
        logger.info(`Verify that it is a list view`);
        const itemDescription: Locator = await this.getRandomItemDescription();
        return await itemDescription.isVisible();
    }

    async isGirdView(): Promise<boolean> {
        logger.info(`Verify that it is a grid view`);
        const itemDescription: Locator = await this.getRandomItemDescription();
        return !(await itemDescription.isVisible());
    }

    async selectSortType(type: string): Promise<void> {
        await this.sortCombobox.selectOption(`${type}`);
        await this.loadSpinner.waitFor({ state: 'hidden' });
    }

    async getAllPrices(): Promise<number[]> {
        const count = await this.allNameItems.count();
        const prices: number[] = [];

        for (let i = 1; i <= count; i++) {
            const salePrice = this.page.locator(`xpath=${this.itemsLocator}[${i}]${this.salePricesLocator}`);
            const regularPrice = this.page.locator(`xpath=${this.itemsLocator}[${i}]${this.pricesLocator}`);

            const priceText = await salePrice.isVisible() ? await salePrice.innerText() : await regularPrice.innerText();

            prices.push(Number(normalizePrice(priceText)));
        }

        return prices;
    }

    async isPriceSortedHighToLow(): Promise<boolean> {
        const prices = await this.getAllPrices();
        for (let i = 0; i < prices.length - 1; i++) {
            if (prices[i] < prices[i + 1]) {
                return false;
            }
        }
        return true;
    }

    async isPriceSortedLowToHigh(): Promise<boolean> {
        const prices = await this.getAllPrices();
        for (let i = 0; i < prices.length - 1; i++) {
            if (prices[i] > prices[i + 1]) {
                return false;
            }
        }
        return true;
    }

    async addRandomItem(products: Product[]): Promise<Product[]> {

        const randomIndex = await getRandomIndex(this.allNameItems);

        const productname = await this.allNameItems.nth(randomIndex).innerText();

        const saleprices: Locator = this.page.locator(`xpath=${this.itemsLocator}[${randomIndex + 1}]${this.salePricesLocator}`);

        const regularprices: Locator = this.page.locator(`xpath=${this.itemsLocator}[${randomIndex + 1}]${this.pricesLocator}`);

        const price = await saleprices.isVisible() ? normalizePrice(await saleprices.innerText()) : normalizePrice(await regularprices.innerText());

        const existingProduct = products.find(product => product.productname === productname.toLowerCase());

        if (existingProduct) {
            existingProduct.quantity += 1;
            existingProduct.subtotal = existingProduct.price * existingProduct.quantity;
        }
        else {
            products.push({
                productname: productname.toLowerCase(),
                price: price,
                quantity: 1,
                subtotal: price,
            });
        }

        await this.allAddToCartBtns.nth(randomIndex).click();
        await this.productAddedBanner.waitFor({ state: 'visible' });
        await this.productAddedBanner.waitFor({ state: 'hidden' });

        return products;
    }

    async addRandomItems(numberOfItems: number): Promise<Product[]> {

        logger.info(`Add item(s) to Cart`);

        let products: Product[] = [];

        for (let i = 1; i <= numberOfItems; i++) {
            products = await this.addRandomItem(products);
        }

        // products.forEach((product, index) => {
        //     const line = Object.values(product).join(" | ");
        //     console.log(`Product ${index + 1}: ${line}`);
        // });
        console.table(products);

        return products;
    }



}