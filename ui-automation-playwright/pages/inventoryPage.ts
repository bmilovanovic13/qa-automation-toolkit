import {Page, Locator, expect} from '@playwright/test';

class InventoryPage{

    private readonly title: Locator;
    readonly shoppingCartBadge: Locator;

    constructor(private readonly page: Page) {
        this.title = this.page.getByTestId('title');
        this.shoppingCartBadge = this.page.getByTestId('shopping-cart-badge');``
    }

    async expectInventoryPageDisplayed(): Promise<void> {
        await expect(this.title).toBeVisible();
        await expect(this.title).toHaveText('Products');
    }

    getAddToCartButton(productSlug: string): Locator {
        return this.page.getByTestId(`add-to-cart-${productSlug}`);
    }

    getRemoveFromCartButton(productSlug: string): Locator {
        return this.page.getByTestId(`remove-${productSlug}`);
    }

    async addProductToCart(productSlug: string): Promise<void> {
        const addToCartButton = this.getAddToCartButton(productSlug);
        await addToCartButton.click();
    }

    async removeProductFromCart(productSlug: string): Promise<void> {
        const removeFromCartButton = this.getRemoveFromCartButton(productSlug);
        await removeFromCartButton.click();
    }

    async goToCartPage(): Promise<void> {
        await this.page.getByTestId('shopping-cart-link').click();
    }
}

export default InventoryPage;