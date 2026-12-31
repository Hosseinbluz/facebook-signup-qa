'use strict';

const { test, expect } = require('@playwright/test');
const {
  USERS,
  PRODUCTS,
  PRODUCT_LIST,
  PRODUCT_BY_NAME,
  SORT_CASES,
  SORT_SELECTOR,
} = require('../test-data/saucedemo.data');
const { loginAs, waitForInventoryImages, readInventory } = require('./helpers/saucedemo');

test.describe('Catalog, sorting, and product details', () => {
  test('TC-08 standard catalog renders six valid products', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await waitForInventoryImages(page);
    const products = await readInventory(page);

    expect(products).toHaveLength(6);
    expect(products.map((p) => p.name)).toEqual(PRODUCT_LIST.map((p) => p.name));
    expect(products.map((p) => p.price)).toEqual(PRODUCT_LIST.map((p) => p.price));
    expect(products.every((p) => p.imgNaturalWidth > 0)).toBe(true);
    expect(new Set(products.map((p) => p.imgSrc)).size).toBe(6);
    expect(products.every((p) => p.buttonText === 'Add to cart')).toBe(true);
  });

  test('TC-09/TC-10 product detail pages match catalog', async ({ page }) => {
    await loginAs(page, USERS.standard);

    for (const product of PRODUCT_LIST) {
      await page.locator(`[data-test="${product.titleLink}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/inventory-item\\.html\\?id=${product.id}$`));
      await expect(page.locator('.inventory_details_name')).toHaveText(product.name);
      await expect(page.locator('.inventory_details_price')).toHaveText(product.price);
      await expect(page.locator('.inventory_details_desc')).not.toBeEmpty();
      await expect
        .poll(async () => page.locator('.inventory_details_img').evaluate((img) => img.naturalWidth))
        .toBeGreaterThan(0);

      await page.locator('[data-test="back-to-products"]').click();
      await expect(page).toHaveURL(/\/inventory\.html$/);
      await expect(page.locator('.inventory_list')).toBeVisible();
    }
  });

  for (const sortCase of SORT_CASES) {
    test(`${sortCase.tc} standard sorting: ${sortCase.label}`, async ({ page }) => {
      await loginAs(page, USERS.standard);
      await page.locator(SORT_SELECTOR).selectOption(sortCase.value);

      await expect
        .poll(async () => (await readInventory(page)).map((p) => p.name))
        .toEqual(sortCase.expectedNames);
    });
  }

  test('TC-32 problem_user product images are valid and product-specific', async ({ page }) => {
    await loginAs(page, USERS.problem);
    const products = await readInventory(page);

    expect(products).toHaveLength(6);
    expect(
      products.filter((p) => p.imgSrc.includes('404')).map((p) => ({ name: p.name, src: p.imgSrc })),
      'problem_user product images must not use the 404 placeholder'
    ).toEqual([]);
    expect(products.every((p) => p.imgNaturalWidth > 0)).toBe(true);
    expect(new Set(products.map((p) => p.imgSrc)).size).toBe(6);
  });

  test('TC-33 problem_user sorting reorders products', async ({ page }) => {
    await loginAs(page, USERS.problem);

    for (const sortCase of SORT_CASES) {
      await page.locator(SORT_SELECTOR).selectOption(sortCase.value);
      const actualNames = (await readInventory(page)).map((p) => p.name);
      expect(actualNames, `problem_user sorting failed for ${sortCase.label} (${sortCase.value})`).toEqual(
        sortCase.expectedNames
      );
    }
  });

  test('TC-36 visual_user prices match baseline catalog', async ({ page }) => {
    await loginAs(page, USERS.visual);
    const products = await readInventory(page);

    const expectedByBaseline = Object.fromEntries(
      products.map((p) => [p.name, PRODUCT_BY_NAME[p.name]?.price])
    );
    const actualByProduct = Object.fromEntries(products.map((p) => [p.name, p.price]));

    expect(actualByProduct, 'visual_user displayed prices should match standard_user baseline').toEqual(
      expectedByBaseline
    );
  });
});
