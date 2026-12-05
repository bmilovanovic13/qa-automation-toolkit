import {test} from '@playwright/test';
import LoginPage from '../../pages/loginPage'; 
import InventoryPage from '../../pages/inventoryPage';

test('allows a standard user to log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.loginAsStandardUser();
  await inventoryPage.expectInventoryPageDisplayed();
});

test('rejects a locked-out user', async ({page}) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('locked_out_user', 'secret_sauce');
  await loginPage.expectAlertTextDisplayed('Epic sadface: Sorry, this user has been locked out.');
  await loginPage.expectLoginPageVisible();
});

test('rejects invalid credentials', async ({page}) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('wrong_username', 'secret_sauce');
  await loginPage.expectAlertTextDisplayed('Epic sadface: Username and password do not match any user in this service');
  await loginPage.expectLoginPageVisible();
});