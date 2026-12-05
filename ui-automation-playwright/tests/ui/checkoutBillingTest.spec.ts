import {test} from '@playwright/test';
import LoginPage from '../../pages/loginPage';
import InventoryPage from '../../pages/inventoryPage';
import CartPage from '../../pages/cartPage';
import { products } from '../../test-data/products';
import CheckoutInformationPage from '../../pages/checkoutInformationPage';
import CheckoutOverviewPage from '../../pages/checkoutOverviewPage';

test('rejects checkout with incomplete information', async ({page}) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    await loginPage.loginAsStandardUser();

    await inventoryPage.expectInventoryPageDisplayed();
    await inventoryPage.addProductToCart(products.backpack.testId);
    await inventoryPage.goToCartPage();

    await cartPage.expectCartPageDisplayed();
    await cartPage.expectProductInCart(products.backpack.name);
    await cartPage.clickCheckoutButton();

    await checkoutInformationPage.expectCheckoutInformationPageDisplayed();
    await checkoutInformationPage.clickContinueButton();
    await checkoutInformationPage.expectAlertTextDisplayed('Error: First Name is required');
    await checkoutInformationPage.fillFirstName('John');
    await checkoutInformationPage.clickContinueButton();
    await checkoutInformationPage.expectAlertTextDisplayed('Error: Last Name is required');
    await checkoutInformationPage.fillLastName('Doe');
    await checkoutInformationPage.clickContinueButton();
    await checkoutInformationPage.expectAlertTextDisplayed('Error: Postal Code is required');
    await checkoutInformationPage.fillPostalCode('12345');
    await checkoutInformationPage.clickContinueButton();

    await checkoutOverviewPage.expectCheckoutOverviewPageDisplayed();
});