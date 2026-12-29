import { Page, Locator } from '@playwright/test';
import { openNewTab, selectRandomOptionFromList } from '../utils/helper'
import { logger } from '../utils/logger';

export class mailPage {
    readonly emailNameBtn: Locator;
    readonly emailNameInput: Locator;
    readonly domainComboboxList: Locator;
    readonly scrambleCheckbox: Locator;
    readonly setButton: Locator;
    readonly emailText: Locator;
    readonly welcomeMailRow: Locator;
    readonly activationMailRow: Locator;
    readonly setPasswordLink: Locator;


    constructor(protected page: Page) {
        this.emailNameBtn = page.locator(`span[title="Click to Edit"]`);
        this.emailNameInput = page.locator(`xpath=//span[@title="Click to Edit"]/input`);
        this.domainComboboxList = page.locator(`#gm-host-select`);
        this.scrambleCheckbox = page.locator(`#use-alias`);
        this.setButton = page.locator(`button:has-text("Set")`);
        this.emailText = page.locator(`#email-widget`);
        this.welcomeMailRow = page.locator(`.mail_row:has-text("Welcome to Guerrilla Mail")`);
        this.activationMailRow = page.locator(`xpath=//td[contains(., "noreply@demo.testarchitect.com")]`);
        this.setPasswordLink = page.getByRole(`link`, { name: `Click here to set your new` });
    }

    async navigateTo(): Promise<void> {
        logger.info(`Navigates to https://www.guerrillamail.com/`);
        await this.page.goto(`https://www.guerrillamail.com/`);
    }

    async setEmail(emailname: string): Promise<string> {

        logger.info(`Set new email on guerrillamail`);

        await this.emailNameBtn.click();

        await this.emailNameInput.fill(emailname);

        await selectRandomOptionFromList(this.domainComboboxList);

        await this.setButton.click();

        await this.scrambleCheckbox.uncheck();

        const newEmail = await this.emailText.innerText();

        return newEmail;
    }

    async selectMail(): Promise<void> {
        await this.activationMailRow.waitFor({ state:'visible'});
        await this.activationMailRow.click();
    }

    async openValidationLink(): Promise<Page> {

        const newpage = await openNewTab(this.page, this.setPasswordLink);

        return newpage;
    }

}


