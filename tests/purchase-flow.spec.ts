import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('E2E: login -> dodavanje u korpu -> checkout -> porudzbina -> logout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

  await test.step('Login', async () => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectLoaded();
  });

  await test.step('Dodavanje proizvoda u korpu', async () => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await inventoryPage.expectCartCount(2);
  });

  await test.step('Provera korpe', async () => {
    await inventoryPage.openCart();
    await cartPage.expectItems(products);
  });

  await test.step('Checkout - unos podataka', async () => {
    await cartPage.checkout();
    await checkoutPage.fillInformation('Marko', 'Markovic', '11070');
  });

  await test.step('Checkout - pregled porudzbine', async () => {
    // 29.99 + 9.99 = 39.98; tax 8% = 3.20; total = 43.18
    await checkoutPage.expectOverview(products, '$39.98', '$3.20', '$43.18');
    await checkoutPage.finish();
  });

  await test.step('Potvrda porudzbine', async () => {
    await checkoutPage.expectOrderComplete();
    await checkoutPage.backHome();
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  await test.step('Logout', async () => {
    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});