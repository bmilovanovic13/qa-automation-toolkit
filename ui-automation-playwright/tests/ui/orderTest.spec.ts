import {test} from '@playwright/test';
import LoginPage from '../../pages/loginPage';
import InventoryPage from '../../pages/inventoryPage';
import CartPage from '../../pages/cartPage';
import CheckoutInformationPage from '../../pages/checkoutInformationPage';
import CheckoutOverviewPage from '../../pages/checkoutOverviewPage';
import CheckoutCompletePage from '../../pages/checkoutCompletePage';
import { products } from '../../test-data/products';

test('completes an order successfully', async ({page}) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    const checkoutCompletePage = new CheckoutCompletePage(page);

    await loginPage.loginAsStandardUser();

    await inventoryPage.expectInventoryPageDisplayed();
    await inventoryPage.addProductToCart(products.backpack.testId);
    await inventoryPage.goToCartPage();

    await cartPage.expectCartPageDisplayed();
    await cartPage.expectProductInCart(products.backpack.name);
    await cartPage.clickCheckoutButton();

    await checkoutInformationPage.expectCheckoutInformationPageDisplayed();
    await checkoutInformationPage.fillCheckoutInformation('John', 'Doe', '12345');
    await checkoutInformationPage.clickContinueButton();

    await checkoutOverviewPage.expectCheckoutOverviewPageDisplayed();
    await checkoutOverviewPage.expectProductInCheckoutOverview(products.backpack.name);
    await checkoutOverviewPage.expectSubtotalLabelDisplayed('Item total: $29.99');
    await checkoutOverviewPage.expectTaxLabelDisplayed('Tax: $2.40');
    await checkoutOverviewPage.expectTotalLabelDisplayed('Total: $32.39');
    await checkoutOverviewPage.clickFinishButton();

    await checkoutCompletePage.expectCheckoutCompletePageDisplayed();
    await checkoutCompletePage.expectCheckoutCompleteHeaderDisplayed('Thank you for your order!');
});