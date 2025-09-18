import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com/';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Fluxo principal - Sauce Demo', () => {

  test('Login com credenciais válidas', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', USERNAME);
    await page.fill('#password', PASSWORD);
    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('Adicionar item ao carrinho e finalizar compra', async ({ page }) => {
    // login
    await page.goto(BASE_URL);
    await page.fill('#user-name', USERNAME);
    await page.fill('#password', PASSWORD);
    await page.click('#login-button');

    // adicionar produto
    await page.click('button[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // ir ao carrinho
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart.html/);

    // checkout
    await page.click('button[data-test="checkout"]');
    await page.fill('input[data-test="firstName"]', 'João');
    await page.fill('input[data-test="lastName"]', 'Silva');
    await page.fill('input[data-test="postalCode"]', '12345');
    await page.click('input[data-test="continue"]');
    await page.click('button[data-test="finish"]');

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('Não deveria permitir finalizar compra com carrinho vazio', async ({ page }) => {
  test.fail(); // marca que esse bug é conhecido

  await page.goto(BASE_URL);
  await page.fill('#user-name', USERNAME);
  await page.fill('#password', PASSWORD);
  await page.click('#login-button');

  await page.click('.shopping_cart_link');
  await expect(page).toHaveURL(/cart.html/);

  await page.click('button[data-test="checkout"]');

  // Aqui o comportamento incorreto acontece:
  await expect(page).not.toHaveURL(/checkout-step-one.html/);
});


  test('Logout do sistema', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', USERNAME);
    await page.fill('#password', PASSWORD);
    await page.click('#login-button');

    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');

    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('#login-button')).toBeVisible();
  });

});
