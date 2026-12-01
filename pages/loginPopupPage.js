import { BasePage } from './basePage.js';

export class LoginPopupPage extends BasePage {

    constructor(page) {
        super(page);

        this.email = page.getByPlaceholder(
            'Введите email',
            { exact: true }
        );

        this.password = page.getByPlaceholder(
            'Введите пароль',
            { exact: true }
        );

        this.submitButton = page.getByRole(
            'button',
            {
                name: 'Войти',
                exact: true,
            }
        );

        this.emailError = page.getByText(
            'Email обязателен',
            { exact: true }
        );

        this.passwordError = page.getByText(
            'Пароль обязателен',
            { exact: true }
        );
    }

    async fill(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
    }

    async submit() {
        await this.submitButton.click();
    }

    async login(email, password) {
        await this.fill(email, password);
        await this.submit();
    }
}