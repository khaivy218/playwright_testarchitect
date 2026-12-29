
import { Page, Locator } from '@playwright/test';
import { logger } from './logger';

export async function openNewTab(page: Page, locator?: Locator): Promise<Page> {

    const newPagePromise = page.context();

    if (locator) {
        const newPagePromise = page.context().waitForEvent(`page`);
        await locator.click();
        const newPage = await newPagePromise;
        await newPage.waitForLoadState(`networkidle`);
        return newPage;
    }

    const newPage = await newPagePromise.newPage();
    await newPage.waitForLoadState();
    return newPage;
}

export async function getRandomIndex(multipleItems: Locator): Promise<number> {
    const items = multipleItems;
    const count = await items.count();
    let randomIndex = Math.floor(Math.random() * count);
    if (randomIndex === 0) randomIndex ++;
    return randomIndex;
}


export async function selectRandomOptionFromList(downdroplist: Locator): Promise<void> {

    const optionCount = await downdroplist.locator(`option`).count();
    //if list is empty
    if (optionCount === 0) {
        logger.error(`List is empty`);
    }
    const randomIndex = Math.floor(Math.random() * optionCount);
    await downdroplist.selectOption({ index: randomIndex });

}







