import { Page, Locator } from '@playwright/test'
import { logger } from '../utils/logger';
import { homePage } from './home.page';

export class resetPasswordPage extends homePage {

    readonly resetPasswordBtn: Locator;
    readonly resetEmailInput: Locator;
    readonly newPasswordInput: Locator;
    readonly reNewPasswordInput: Locator;
    readonly saveBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.resetPasswordBtn = this.page.getByRole(`button`, { name: `Reset password` })
        this.resetEmailInput = this.page.getByRole(`textbox`, { name: `Username or email` })
        this.newPasswordInput = this.page.locator(`#password_1`);
        this.reNewPasswordInput= this.page.locator(`#password_2`);
        this.saveBtn = this.page.getByRole(`button`, { name: `Save` });
    };

    async setNewPassword(password:string): Promise<void> {
        logger.info(`Set new password`);
        await this.newPasswordInput.fill(password);
        await this.reNewPasswordInput.fill(password);
        await this.saveBtn.click();
    };
}