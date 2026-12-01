import { BasePage } from './basePage.js';

export class MainPage extends BasePage {

    constructor(page) {
        super(page);

        this.loginButton = page.locator(
            '[data-marker="login-button-desktop"]'
        );

        this.userMenu = page.getByText(
            'Мария',
            { exact: true }
        );

        this.profileLink = page.getByText(
            'Профиль и настройки',
            { exact: true }
        );
    }

    async openLogin() {
        await this.loginButton.click();
    }

    async openProfile() {
        await this.userMenu.click();
        await this.profileLink.click();

        await this.page.waitForURL(
            '**/my/profile'
        );
    }
}