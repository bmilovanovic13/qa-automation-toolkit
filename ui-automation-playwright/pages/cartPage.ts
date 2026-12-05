import {Locator, Page, expect} from '@playwright/test';

class CartPage {

    readonly title: Locator;
    readonly productName: Locator;
    readonly checkoutButton: Locator;

    constructor(private readonly page: Page) {
        this.title = this.page.getByTestId('title');
        this.productName = this.page.getByTestId('inventory-item-name');
        this.checkoutButton = this.page.getByRole('button', { name: 'Checkout' });
    }

    async expectCartPageDisplayed(): Promise<void> {
        await expect(this.title).toBeVisible();
        await expect(this.title).toHaveText('Your Cart');
    }

    async expectProductInCart(productName: string): Promise<void> {
        const product = this.productName.filter({ hasText: productName });

        await expect(product).toBeVisible();
        await expect(product).toHaveText(productName);
    }

    async clickCheckoutButton(): Promise<void> {
        await this.checkoutButton.click();  
    }
}

export default CartPage;