import { Locator, Page } from '@playwright/test';
import { Departments } from '../enum/departments.enum';
import { logger } from '../utils/logger';
import { Element } from '../element/elements'
import { SelectorType } from '../element/element-factory';
import { normalizePrice } from '../data/product.data'
import { Product } from '../types/product.type';


export abstract class abstractPage {

    readonly loginBtn: Locator;
    readonly departmentsMenu: Locator;
    readonly cartBtn: Locator;
    readonly checkoutBtn: Locator;

    constructor(protected page: Page) {
        this.loginBtn = this.page.getByRole(`link`, { name: `Log in / Sign up` });
        this.departmentsMenu = this.page.locator(`xpath=.//div[@class="secondary-menu-wrapper"]`);
        this.cartBtn = this.page.locator(`xpath=.//span[@class="et_connect-block-sep"]/following-sibling::div/a[@href="https://demo.testarchitect.com/cart/"]`);
        this.checkoutBtn = this.page.locator(`xpath=(//div[@class="et-mini-content"]//a[@class="button btn-checkout wc-forward"])[1]`);
    }

    getDepartmentMenu(value: string): Locator {
        return this.page.locator(`xpath=.//div[@class='secondary-menu-toggle']/../../div//a[contains(text(),'${value}')]`);
    }

    async navigateToDeparment(department: Departments): Promise<void> {
        logger.info(`Navigate to department: ${department}`);
        await this.departmentsMenu.hover();
        await this.getDepartmentMenu(department).click();
        await this.waitForPageLoad();

    }

    async navigateTo(url: string): Promise<void> {
        logger.info(`Go to ${url}`);
        await this.page.goto(url);
        await this.waitForPageLoad();
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('domcontentloaded');
    }

    async navigateToCart(): Promise<void> {
        logger.info(`Navigate to Cart`);
        await this.cartBtn.click();
        await this.waitForPageLoad();
    }

    async navigateToCheckout(): Promise<void> {
        await this.cartBtn.hover();
        await this.checkoutBtn.waitFor({state:'visible'});
        await this.checkoutBtn.click();
        await this.waitForPageLoad();
    }



    async isPageDisplay(partialUrl: string): Promise<boolean> {
        return this.page.url().includes(`${partialUrl}`);

    }

    //---------------------------------------------------------------------
    protected el(selector: string, type?: SelectorType): Element {
        return new Element(this.page, selector, type);
    }

}