import {Page, Locator, expect} from '@playwright/test';

class CheckoutOverviewPage {

    private readonly title: Locator;
    private readonly inventoryItemName: Locator;
    private readonly subtotalLabel: Locator;
    private readonly taxLabel: Locator;
    private readonly totalLabel: Locator;
    private readonly finishButton: Locator;

    constructor(private readonly page: Page) {
        this.title = this.page.getByTestId('title');
        this.inventoryItemName = this.page.getByTestId('inventory-item-name');
        this.subtotalLabel = this.page.getByTestId('subtotal-label');
        this.taxLabel = this.page.getByTestId('tax-label');
        this.totalLabel = this.page.getByTestId('total-label');
        this.finishButton = this.page.getByRole('button', { name: 'Finish' });
    }

    async expectCheckoutOverviewPageDisplayed(): Promise<void> {
        await expect(this.title).toBeVisible();
        await expect(this.title).toHaveText('Checkout: Overview');
    }

    async expectProductInCheckoutOverview(productName: string): Promise<void> {
        const product = this.inventoryItemName.filter({ hasText: productName });

        await expect(product).toBeVisible();
        await expect(product).toHaveText(productName);
    }

    async expectSubtotalLabelDisplayed(expectedText: string): Promise<void> {
        await expect.soft(this.subtotalLabel).toBeVisible();
        await expect.soft(this.subtotalLabel).toHaveText(expectedText);
    }

    async expectTaxLabelDisplayed(expectedText: string): Promise<void> {
        await expect.soft(this.taxLabel).toBeVisible();
        await expect.soft(this.taxLabel).toHaveText(expectedText);
    }

    async expectTotalLabelDisplayed(expectedText: string): Promise<void> {
        await expect.soft(this.totalLabel).toBeVisible();
        await expect.soft(this.totalLabel).toHaveText(expectedText);
    }

    async clickFinishButton(): Promise<void> {
        await this.finishButton.click();
    }
}

export default CheckoutOverviewPage;