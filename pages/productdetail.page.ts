import { Page, Locator } from '@playwright/test'
import { logger } from '../utils/logger';
import { productTypePage } from './producttype.page';
import { Product } from '../types/product.type';
import { normalizePrice } from '../data/product.data';

export class productDetailPage extends productTypePage {

    readonly addToCartBtn: Locator;
    readonly productPriceTxt: Locator;
    readonly productNameTxt: Locator;
    readonly productQuantityInput: Locator;
    readonly reviewTab: Locator;
    readonly reviewTextbox: Locator;
    readonly submitBtn: Locator


    constructor(page: Page) {
        super(page);
        this.addToCartBtn = this.page.locator(`xpath=//h1[@class="product_title entry-title"]/..//button[@type="submit"]`);
        this.productPriceTxt = this.page.locator(`xpath=.//div[@class="product-information-inner"]//span[@class="woocommerce-Price-amount amount"]`);
        this.productNameTxt = this.page.locator(`xpath=.//h1[@class="product_title entry-title"]`);
        this.productQuantityInput = this.page.locator(`xpath=.//input[@type="number"]`);
        this.reviewTab = this.page.locator(`xpath=//a[@id="tab_reviews"]`);
        this.reviewTextbox = this.page.locator(`xpath=//textarea[@id="comment"]`);
        this.submitBtn = this.page.locator(`xpath=//input[@id="submit"]`);
    };

    async addItemToCart(): Promise<void> {
        logger.info("Add item to Cart");
        await this.addToCartBtn.first().waitFor({ state: 'visible' });
        await this.addToCartBtn.first().click();
        await this.productAddedBanner.waitFor({ state: 'visible' });
    }

    async getProductInfo(): Promise<Product[]> {
        const products: Product[] = [];
        const name = await this.productNameTxt.first().innerText();
        const quantityValue = Number(await this.productQuantityInput.first().inputValue());
        const count = await this.productPriceTxt.count();
        const price = (count > 1) ? normalizePrice(await this.productPriceTxt.nth(1).innerText()) : normalizePrice(await this.productPriceTxt.nth(0).innerText());
        products.push({
            productname: name.toLowerCase(),
            quantity: quantityValue,
            price: price,
            subtotal: price * quantityValue,
        });

        // logger.info(`Product info on Details Page:\n${Object.values(products[0]).join(" | ")}`);
        console.table(products);

        return products;
    }

    getRateStars(rating: string): Locator {
        return this.page.locator(`//a[@class="star-${rating}"]`);
    }

    async writeReview(rating: string, review: string): Promise<void> {
        await this.reviewTab.click();
        await this.getRateStars(rating).click();
        await this.reviewTextbox.fill(`${review}`);
        await this.submitBtn.click();
    }

    async isReviewPostDisplay(review: string): Promise<boolean> {
        const reviewLocator = await this.page.locator(`//div[@class="description"]//p[text()="${review}"]`);
        return reviewLocator.isVisible();
    }






}