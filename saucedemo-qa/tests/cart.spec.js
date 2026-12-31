'use strict';

const { test, expect } = require('@playwright/test');
const {
  USERS,
  PRODUCTS,
  PRODUCT_BY_NAME,
} = require('../test-data/saucedemo.data');
const {
  login,
  loginAs,
  logout,
  addProduct,
  addProducts,
  openCart,
  readInventory,
  readCart,
  cartStorage,
} = require('./helpers/saucedemo');

test.describe('Shopping cart and session state', () => {
  test('TC-15/TC-16 add single and multiple products', async ({ page }) => {
    await loginAs(page, USERS.standard);

    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    await addProduct(page, PRODUCTS.backpack);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect.poll(() => cartStorage(page)).toBe('[4]');

    await addProduct(page, PRODUCTS.bikeLight);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    await expect.poll(() => cartStorage(page)).toBe('[4,0]');
    await expect(page.locator(`[data-test="${PRODUCTS.backpack.removeId}"]`)).toHaveText('Remove');
    await expect(page.locator(`[data-test="${PRODUCTS.bikeLight.removeId}"]`)).toHaveText('Remove');

    await openCart(page);
    const items = await readCart(page);
    expect(items.map((item) => item.name)).toEqual([
      PRODUCTS.backpack.name,
      PRODUCTS.bikeLight.name,
    ]);
    expect(items.map((item) => item.price)).toEqual([
      PRODUCTS.backpack.price,
      PRODUCTS.bikeLight.price,
    ]);
  });

  test('TC-17 remove one product from cart', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProducts(page, [PRODUCTS.backpack, PRODUCTS.bikeLight]);
    await openCart(page);

    await page.locator(`[data-test="${PRODUCTS.backpack.removeId}"]`).click();

    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect.poll(() => cartStorage(page)).toBe('[0]');
    const items = await readCart(page);
    expect(items.map((item) => item.name)).toEqual([PRODUCTS.bikeLight.name]);
  });

  test('TC-18 cart prices, quantities, and descriptions match catalog', async ({ page }) => {
    await loginAs(page, USERS.standard);
    const inventory = await readInventory(page);
    await addProducts(page, [PRODUCTS.backpack, PRODUCTS.bikeLight]);
    await openCart(page);

    const items = await readCart(page);
    expect(items).toHaveLength(2);
    for (const item of items) {
      const catalogProduct = PRODUCT_BY_NAME[item.name];
      expect(catalogProduct, `Unexpected cart product: ${item.name}`).toBeTruthy();
      expect(item.price).toBe(catalogProduct.price);
      expect(item.quantity).toBe('1');
      const inventoryProduct = inventory.find((p) => p.name === item.name);
      expect(inventoryProduct, `Product missing from inventory: ${item.name}`).toBeTruthy();
      expect(item.description).toBe(inventoryProduct.description);
    }
  });

  test('TC-19 cart survives page reload', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProduct(page, PRODUCTS.backpack);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect.poll(() => cartStorage(page)).toBe('[4]');

    await page.reload();
    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect.poll(() => cartStorage(page)).toBe('[4]');
    await expect(page.locator(`[data-test="${PRODUCTS.backpack.removeId}"]`)).toHaveText('Remove');
  });

  test('TC-20 cart state persists through product details and back', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProduct(page, PRODUCTS.backpack);

    await page.locator(`[data-test="${PRODUCTS.backpack.titleLink}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/inventory-item\\.html\\?id=${PRODUCTS.backpack.id}$`));
    await expect(page.locator('.inventory_details_name')).toHaveText(PRODUCTS.backpack.name);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await openCart(page);
    const items = await readCart(page);
    expect(items.map((item) => item.name)).toEqual([PRODUCTS.backpack.name]);
  });

  test('TC-21 Reset App State restores Add to cart button immediately', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProduct(page, PRODUCTS.backpack);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect.poll(() => cartStorage(page)).toBe('[4]');

    await page.locator('#react-burger-menu-btn').click();
    await expect(page.locator('#reset_sidebar_link')).toBeVisible();
    await page.locator('#reset_sidebar_link').click();

    await expect.poll(() => cartStorage(page)).toBeNull();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

    const firstProductButton = page.locator('[data-test="inventory-item"]').first().locator('button');
    await expect(
      firstProductButton,
      'Product button must change to "Add to cart" immediately after Reset App State (DEF-01)'
    ).toHaveText('Add to cart');
  });

  test('TC-22 Continue Shopping returns to inventory with cart intact', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProduct(page, PRODUCTS.backpack);
    await openCart(page);

    await page.locator('[data-test="continue-shopping"]').click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect(page.locator(`[data-test="${PRODUCTS.backpack.removeId}"]`)).toHaveText('Remove');
    await expect.poll(() => cartStorage(page)).toBe('[4]');
  });

  test('TC-34 cart is isolated between different users', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProduct(page, PRODUCTS.backpack);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect.poll(() => cartStorage(page)).toBe('[4]');

    await logout(page);
    await login(page, USERS.problem);

    await expect(
      page.locator('.shopping_cart_badge'),
      'problem_user must not inherit standard_user cart badge after logout/login (DEF-06)'
    ).toHaveCount(0);
    await expect
      .poll(() => cartStorage(page))
      .toBeNull();
    await openCart(page);
    expect(await readCart(page), 'problem_user cart must be empty after account switch').toEqual([]);
  });
});
