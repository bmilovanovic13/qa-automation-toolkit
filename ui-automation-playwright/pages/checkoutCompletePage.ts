import {expect, Locator, Page} from '@playwright/test';

class CheckoutCompletePage {
 
    private readonly title: Locator;
    private readonly completeHeader: Locator;

    constructor(private readonly page: Page) {
        this.title = this.page.getByTestId('title');
        this.completeHeader = this.page.getByTestId('complete-header');
    }

    async expectCheckoutCompletePageDisplayed(): Promise<void> {
        await expect(this.title).toBeVisible();
        await expect(this.title).toHaveText('Checkout: Complete!');
    }

    async expectCheckoutCompleteHeaderDisplayed(expectedText: string): Promise<void> {
        await expect(this.completeHeader).toBeVisible();
        await expect(this.completeHeader).toHaveText(expectedText);
    }
}

export default CheckoutCompletePage;