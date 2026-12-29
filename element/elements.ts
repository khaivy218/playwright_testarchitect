import { Page, Locator } from '@playwright/test';
import { ElementFactory, SelectorType } from './element-factory';

export class Element {

    private locator: Locator;

    constructor(
        private page: Page,
        private selector: string,
        private type: SelectorType = 'label',
    ) {
        this.locator = ElementFactory.get(this.page, this.selector, this.type);
    }

    setDynamic(...args: string[]) {
        this.locator = ElementFactory.get(this.page, this.selector, this.type, ...args);
        return this;
    }

    /// Methods
    async click() {
        console.log(`Clicking on element with selector: ${this.selector} and type: ${this.type}`);
        await this.locator.click();
    }

    async fill(value: string) {
        await this.locator.clear();
        console.log(`Filling element with selector: ${this.selector} and type: ${this.type} with value: ${value}`);
        await this.locator.fill(value);
    }
}