import {Locator, Page, expect} from '@playwright/test';

class CheckoutInformationPage {
    private readonly title: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly postalCodeInput: Locator;
    private readonly continueButton: Locator;
    private readonly alert: Locator;

    constructor(private readonly page: Page) {
        this.title = this.page.getByTestId('title');
        this.firstNameInput = this.page.getByPlaceholder('First Name');
        this.lastNameInput = this.page.getByPlaceholder('Last Name');
        this.postalCodeInput = this.page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = this.page.getByRole('button', { name: 'Continue' });
        this.alert = this.page.getByRole('alert');
    }

    async expectCheckoutInformationPageDisplayed(): Promise<void> {
        await expect(this.title).toBeVisible();
        await expect(this.title).toHaveText('Checkout: Your Information');
    }

    async fillFirstName(firstName: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
    }

    async fillLastName(lastName: string): Promise<void> {
        await this.lastNameInput.fill(lastName);
    }

    async fillPostalCode(postalCode: string): Promise<void> {
        await this.postalCodeInput.fill(postalCode);
    }

    async clickContinueButton(): Promise<void> {
        await this.continueButton.click();
    }

    async expectAlertTextDisplayed(expectedText: string): Promise<void> {
        await expect(this.alert).toBeVisible();
        await expect(this.alert).toHaveText(expectedText);
    }

    async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.fillFirstName(firstName);
        await this.fillLastName(lastName);
        await this.fillPostalCode(postalCode);
    }
}

export default CheckoutInformationPage;
