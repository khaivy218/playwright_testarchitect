import { Locator, Page } from '@playwright/test';
import { abstractPage } from './abstract.page';
import { logger } from '../utils/logger';
import { Product } from '../types/product.type';

export class homePage extends abstractPage {

    constructor(page: Page) {
        super(page);
    }


    //---------------------------------------------------------------------
    private searchInput = this.el('textbox:Search input', 'role');
    private itemLink = this.el('{0}:{1}', 'role');
    private menuLink = this.el('(//a[text()="{0}"])[1]', 'xpath');

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
    }

    async clickOnItem(itemName: string) {
        await this.itemLink.setDynamic('link', itemName).click();
    }

    async clickOnMenu(menuName: string) {
        await this.menuLink.setDynamic(menuName).click();
    }


}
