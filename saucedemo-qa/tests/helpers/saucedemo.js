'use strict';

const { expect } = require('@playwright/test');
const {
  BASE_URL,
  PASSWORD,
  USERS,
  CUSTOMER,
} = require('../../test-data/saucedemo.data');

async function openLoginPage(page) {
  await page.goto(BASE_URL);
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
}

async function login(page, username = USERS.standard, password = PASSWORD) {
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.locator('.inventory_list')).toBeVisible();
}

async function loginAs(page, username) {
  await openLoginPage(page);
  await login(page, username);
}

async function logout(page) {
  await page.locator('#react-burger-menu-btn').click();
  await expect(page.locator('#logout_sidebar_link')).toBeVisible();
  await page.locator('#logout_sidebar_link').click();
  await expect(page).toHaveURL(BASE_URL);
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
}

async function addProduct(page, product) {
  await page.locator(`[data-test="${product.addId}"]`).click();
  await expect(page.locator(`[data-test="${product.removeId}"]`)).toHaveText('Remove');
}

async function addProducts(page, products) {
  for (const product of products) {
    await addProduct(page, product);
  }
}

async function openCart(page) {
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.locator('.cart_list')).toBeVisible();
}

async function goToCheckout(page) {
  await openCart(page);
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  await expect(page.locator('[data-test="firstName"]')).toBeVisible();
}

async function fillCheckout(page, customer = CUSTOMER) {
  await page.locator('[data-test="firstName"]').fill(customer.firstName);
  await page.locator('[data-test="lastName"]').fill(customer.lastName);
  await page.locator('[data-test="postalCode"]').fill(customer.postalCode);
}

async function continueToOverview(page) {
  await page.locator('[data-test="continue"]').click();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.locator('[data-test="finish"]')).toBeVisible();
}

async function waitForInventoryImages(page) {
  await expect
    .poll(() =>
      page
        .locator('[data-test="inventory-item"] img')
        .evaluateAll((imgs) => imgs.length === 6 && imgs.every((img) => img.complete))
    )
    .toBe(true);
}

async function readInventory(page) {
  return page.locator('[data-test="inventory-item"]').evaluateAll((items) =>
    items.map((el) => {
      const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
      const img = el.querySelector('img');
      const button = el.querySelector('button');
      return {
        name: clean(el.querySelector('[data-test="inventory-item-name"]')?.innerText),
        description: clean(el.querySelector('[data-test="inventory-item-desc"]')?.innerText),
        price: clean(el.querySelector('[data-test="inventory-item-price"]')?.innerText),
        imgSrc: img?.getAttribute('src') || '',
        imgNaturalWidth: img?.naturalWidth || 0,
        buttonId: button?.getAttribute('data-test') || '',
        buttonText: clean(button?.innerText),
      };
    })
  );
}

async function readCart(page) {
  return page.locator('.cart_item').evaluateAll((items) =>
    items.map((el) => {
      const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
      return {
        name: clean(el.querySelector('[data-test="inventory-item-name"]')?.innerText),
        description: clean(el.querySelector('[data-test="inventory-item-desc"]')?.innerText),
        price: clean(el.querySelector('[data-test="inventory-item-price"]')?.innerText),
        quantity: clean(el.querySelector('[data-test="item-quantity"]')?.innerText),
      };
    })
  );
}

async function readOverview(page) {
  return page.evaluate(() => {
    const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
    return {
      heading: clean(document.querySelector('.title')?.innerText),
      items: [...document.querySelectorAll('.cart_item')].map((el) => ({
        name: clean(el.querySelector('[data-test="inventory-item-name"]')?.innerText),
        price: clean(el.querySelector('[data-test="inventory-item-price"]')?.innerText),
        quantity: clean(el.querySelector('[data-test="item-quantity"]')?.innerText),
      })),
      subtotal: clean(document.querySelector('[data-test="subtotal-label"]')?.innerText),
      tax: clean(document.querySelector('[data-test="tax-label"]')?.innerText),
      total: clean(document.querySelector('[data-test="total-label"]')?.innerText),
      summaryText: [...document.querySelectorAll('.summary_info > div')]
        .map((el) => clean(el.innerText))
        .join(' | '),
    };
  });
}

async function cartStorage(page) {
  return page.evaluate(() => localStorage.getItem('cart-contents'));
}

module.exports = {
  openLoginPage,
  login,
  loginAs,
  logout,
  addProduct,
  addProducts,
  openCart,
  goToCheckout,
  fillCheckout,
  continueToOverview,
  waitForInventoryImages,
  readInventory,
  readCart,
  readOverview,
  cartStorage,
};
