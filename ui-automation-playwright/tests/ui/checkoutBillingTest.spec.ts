import { test } from '../../fixtures/customFixtures';
import { products } from '../../test-data/products';

test('rejects checkout with incomplete information', async ({ loginPage, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage }) => {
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