'use strict';

const { test, expect } = require('@playwright/test');
const {
  BASE_URL,
  PASSWORD,
  USERS,
  ERRORS,
} = require('../test-data/saucedemo.data');
const { openLoginPage, login, logout } = require('./helpers/saucedemo');

test.describe('Authentication and session', () => {
  test('TC-01 valid login redirects to inventory', async ({ page }) => {
    await openLoginPage(page);
    await login(page, USERS.standard, PASSWORD);

    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  });

  test('TC-02 invalid credentials are rejected', async ({ page }) => {
    await openLoginPage(page);
    await page.locator('[data-test="username"]').fill(USERS.standard);
    await page.locator('[data-test="password"]').fill('wrong_password');
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('[data-test="error"]')).toHaveText(ERRORS.invalidCredentials);
    await expect(page.locator('.inventory_list')).toHaveCount(0);
  });

  test('TC-03 unknown username is rejected', async ({ page }) => {
    await openLoginPage(page);
    await page.locator('[data-test="username"]').fill('unknown_user');
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('[data-test="error"]')).toHaveText(ERRORS.invalidCredentials);
    await expect(page.locator('.inventory_list')).toHaveCount(0);
  });

  test('TC-04 empty username is rejected', async ({ page }) => {
    await openLoginPage(page);
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('[data-test="error"]')).toHaveText(ERRORS.usernameRequired);
    await expect(page.locator('.inventory_list')).toHaveCount(0);
  });

  test('TC-05 empty password is rejected', async ({ page }) => {
    await openLoginPage(page);
    await page.locator('[data-test="username"]').fill(USERS.standard);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('[data-test="error"]')).toHaveText(ERRORS.passwordRequired);
    await expect(page.locator('.inventory_list')).toHaveCount(0);
  });

  test('TC-06 locked-out user is rejected', async ({ page }) => {
    await openLoginPage(page);
    await page.locator('[data-test="username"]').fill(USERS.locked);
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('[data-test="error"]')).toHaveText(ERRORS.lockedOut);
    await expect(page.locator('.inventory_list')).toHaveCount(0);
  });

  test('TC-07 logout and protected-route redirect', async ({ page }) => {
    await openLoginPage(page);
    await login(page, USERS.standard, PASSWORD);

    await logout(page);
    await expect(page).toHaveURL(BASE_URL);

    await page.goto(`${BASE_URL}inventory.html`);
    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('[data-test="error"]')).toHaveText(ERRORS.protectedInventory);
    await expect(page.locator('.inventory_list')).toHaveCount(0);
  });
});
