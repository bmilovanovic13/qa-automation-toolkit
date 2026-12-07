import { test, expect } from '../../fixtures/customFixtures';
import { products } from '../../test-data/products';

test('adds and removes a product from the cart', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsStandardUser();
    await inventoryPage.expectInventoryPageDisplayed();

    await inventoryPage.addProductToCart(products.backpack.testId);
    await expect(inventoryPage.getRemoveFromCartButton(products.backpack.testId)).toBeVisible();
    await expect(inventoryPage.shoppingCartBadge).toHaveText('1');

    await inventoryPage.removeProductFromCart(products.backpack.testId);
    await expect(inventoryPage.getAddToCartButton(products.backpack.testId)).toBeVisible();
    await expect(inventoryPage.shoppingCartBadge).toHaveCount(0);
});