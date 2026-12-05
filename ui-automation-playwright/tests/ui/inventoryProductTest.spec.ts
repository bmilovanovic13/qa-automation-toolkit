import {test, expect} from '@playwright/test';
import LoginPage from '../../pages/loginPage';
import InventoryPage from '../../pages/inventoryPage';
import { products } from '../../test-data/products';

test('adds and removes a product from the cart', async ({page}) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.loginAsStandardUser();
    await inventoryPage.expectInventoryPageDisplayed();

    await inventoryPage.addProductToCart(products.backpack.testId);
    await expect(inventoryPage.getRemoveFromCartButton(products.backpack.testId)).toBeVisible();
    await expect(inventoryPage.shoppingCartBadge).toHaveText('1');
    await inventoryPage.removeProductFromCart(products.backpack.testId);
    await expect(inventoryPage.getAddToCartButton(products.backpack.testId)).toBeVisible();
    await expect(inventoryPage.shoppingCartBadge).toHaveCount(0);
});