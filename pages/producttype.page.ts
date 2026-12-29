import { Page, Locator } from '@playwright/test'
import { logger } from '../utils/logger';
import { getRandomIndex } from '../utils/helper';
import { shopPage } from './shop.page';

export class productTypePage extends shopPage {

    constructor(page: Page) {
        super(page);

    };

}