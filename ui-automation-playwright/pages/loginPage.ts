import { Locator, Page, expect } from "@playwright/test";
import { users } from "../test-data/users";

class LoginPage {

    private readonly loginLogo: Locator;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly alert: Locator;

    constructor(private readonly page: Page) {
        this.loginLogo = this.page.locator('.login_logo');
        this.usernameInput = this.page.getByPlaceholder('Username');
        this.passwordInput = this.page.getByPlaceholder('Password');
        this.loginButton = this.page.getByTestId('login-button');
        this.alert = this.page.getByRole('alert');
    }

    async expectLoginPageVisible(): Promise<void> {
        await expect(this.loginLogo).toBeVisible();
    }

    async login(username: string, password: string): Promise<void> {
        await this.page.goto('/');
        await this.expectLoginPageVisible();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async loginAsStandardUser(): Promise<void> {
        await this.login(users.standard.username, users.standard.password);
    }

    async expectAlertTextDisplayed(expectedText: string): Promise<void> {
        await expect(this.alert).toBeVisible();
        await expect(this.alert).toHaveText(expectedText);
    }
}

export default LoginPage;