'use strict';

const { test, expect } = require('@playwright/test');
const {
  USERS,
  PRODUCTS,
  PRODUCT_BY_NAME,
  CUSTOMER,
  WHITESPACE_CUSTOMER,
  ERRORS,
  CHECKOUT_TOTALS,
} = require('../test-data/saucedemo.data');
const {
  loginAs,
  addProduct,
  addProducts,
  openCart,
  goToCheckout,
  fillCheckout,
  continueToOverview,
  readInventory,
  readOverview,
  cartStorage,
} = require('./helpers/saucedemo');

const REQUIRED_FIELD_CASES = [
  {
    tc: 'TC-23',
    label: 'all fields empty',
    customer: { firstName: '', lastName: '', postalCode: '' },
    error: ERRORS.firstNameRequired,
  },
  {
    tc: 'TC-24',
    label: 'last name missing',
    customer: { firstName: 'QA', lastName: '', postalCode: '12345' },
    error: ERRORS.lastNameRequired,
  },
  {
    tc: 'TC-25',
    label: 'postal code missing',
    customer: { firstName: 'QA', lastName: 'Tester', postalCode: '' },
    error: ERRORS.postalCodeRequired,
  },
];

test.describe('Checkout, order totals, and confirmation', () => {
  for (const testCase of REQUIRED_FIELD_CASES) {
    test(`${testCase.tc} required-field validation: ${testCase.label}`, async ({ page }) => {
      await loginAs(page, USERS.standard);
      await addProduct(page, PRODUCTS.backpack);
      await goToCheckout(page);
      await fillCheckout(page, testCase.customer);

      await page.locator('[data-test="continue"]').click();

      await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
      await expect(page.locator('[data-test="error"]')).toHaveText(testCase.error);
      if (testCase.tc === 'TC-23') {
        for (const field of ['firstName', 'lastName', 'postalCode']) {
          await expect(page.locator(`[data-test="${field}"]`)).toHaveClass(/error/);
        }
      }
    });
  }

  test('TC-26 whitespace-only customer information is rejected', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProduct(page, PRODUCTS.backpack);
    await goToCheckout(page);
    await fillCheckout(page, WHITESPACE_CUSTOMER);

    await page.locator('[data-test="continue"]').click();

    await expect(
      page,
      'Whitespace-only customer fields must be rejected and stay on step 1 (DEF-02)'
    ).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test('TC-27 valid customer information advances to overview', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProduct(page, PRODUCTS.backpack);
    await goToCheckout(page);
    await fillCheckout(page, CUSTOMER);

    await continueToOverview(page);

    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  });

  for (const totals of Object.values(CHECKOUT_TOTALS)) {
    test(`${totals.tc} overview items and ${totals.productKeys.length}-item totals`, async ({ page }) => {
      const products = totals.productKeys.map((key) => PRODUCTS[key]);
      await loginAs(page, USERS.standard);
      await addProducts(page, products);
      await goToCheckout(page);
      await fillCheckout(page, CUSTOMER);
      await continueToOverview(page);

      const overview = await readOverview(page);
      expect(overview.heading).toBe('Checkout: Overview');
      expect(overview.items.map((item) => item.name)).toEqual(products.map((p) => p.name));
      expect(overview.items.map((item) => item.price)).toEqual(products.map((p) => p.price));
      expect(overview.items.every((item) => item.quantity === '1')).toBe(true);
      expect(overview.summaryText).toContain('SauceCard #31337');
      expect(overview.summaryText).toContain('Free Pony Express Delivery!');
      expect(overview.subtotal).toBe(totals.subtotal);
      expect(overview.tax).toBe(totals.tax);
      expect(overview.total).toBe(totals.total);
    });
  }

  test('TC-30 Finish shows confirmation and clears the cart', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await addProducts(page, [PRODUCTS.backpack, PRODUCTS.bikeLight]);
    await goToCheckout(page);
    await fillCheckout(page, CUSTOMER);
    await continueToOverview(page);

    await page.locator('[data-test="finish"]').click();

    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(page.locator('[data-test="complete-text"]')).not.toBeEmpty();
    await expect.poll(() => cartStorage(page)).toBeNull();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    await expect.poll(() => cartStorage(page)).toBeNull();
    const inventory = await readInventory(page);
    expect(inventory.every((p) => p.buttonText === 'Add to cart')).toBe(true);
  });

  test('TC-31 empty cart cannot proceed to checkout', async ({ page }) => {
    await loginAs(page, USERS.standard);
    await openCart(page);

    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(
      page.locator('[data-test="checkout"]'),
      'Checkout must be blocked for an empty cart; a $0 order is possible when it is enabled (DEF-03)'
    ).toBeDisabled();
  });

  test('TC-35 error_user checkout information, Last Name retention, and Finish', async ({ page }) => {
    await loginAs(page, USERS.error);
    await addProduct(page, PRODUCTS.backpack);
    await goToCheckout(page);

    await page.locator('[data-test="firstName"]').fill('QA');
    await page.locator('[data-test="lastName"]').pressSequentially('Tester', { delay: 20 });
    await page.locator('[data-test="postalCode"]').fill('12345');

    await expect
      .soft(
        page.locator('[data-test="lastName"]'),
        'error_user Last Name field must retain typed input "Tester" (DEF-07)'
      )
      .toHaveValue('Tester');

    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);

    await page.locator('[data-test="finish"]').click();
    await expect(
      page,
      'error_user Finish must navigate to the order confirmation page (DEF-08)'
    ).toHaveURL(/\/checkout-complete\.html$/, { timeout: 4000 });
  });
});
