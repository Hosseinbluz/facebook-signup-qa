'use strict';

const BASE_URL = 'https://www.saucedemo.com/';
const PASSWORD = 'secret_sauce';

const USERS = {
  standard: 'standard_user',
  locked: 'locked_out_user',
  problem: 'problem_user',
  performance: 'performance_glitch_user',
  error: 'error_user',
  visual: 'visual_user',
};

// Baseline catalog as observed for standard_user (TC-08).
const PRODUCTS = {
  backpack: {
    key: 'backpack',
    id: '4',
    name: 'Sauce Labs Backpack',
    price: '$29.99',
    addId: 'add-to-cart-sauce-labs-backpack',
    removeId: 'remove-sauce-labs-backpack',
    titleLink: 'item-4-title-link',
  },
  bikeLight: {
    key: 'bikeLight',
    id: '0',
    name: 'Sauce Labs Bike Light',
    price: '$9.99',
    addId: 'add-to-cart-sauce-labs-bike-light',
    removeId: 'remove-sauce-labs-bike-light',
    titleLink: 'item-0-title-link',
  },
  boltTShirt: {
    key: 'boltTShirt',
    id: '1',
    name: 'Sauce Labs Bolt T-Shirt',
    price: '$15.99',
    addId: 'add-to-cart-sauce-labs-bolt-t-shirt',
    removeId: 'remove-sauce-labs-bolt-t-shirt',
    titleLink: 'item-1-title-link',
  },
  fleeceJacket: {
    key: 'fleeceJacket',
    id: '5',
    name: 'Sauce Labs Fleece Jacket',
    price: '$49.99',
    addId: 'add-to-cart-sauce-labs-fleece-jacket',
    removeId: 'remove-sauce-labs-fleece-jacket',
    titleLink: 'item-5-title-link',
  },
  onesie: {
    key: 'onesie',
    id: '2',
    name: 'Sauce Labs Onesie',
    price: '$7.99',
    addId: 'add-to-cart-sauce-labs-onesie',
    removeId: 'remove-sauce-labs-onesie',
    titleLink: 'item-2-title-link',
  },
  testShirt: {
    key: 'testShirt',
    id: '3',
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: '$15.99',
    addId: 'add-to-cart-test.allthethings()-t-shirt-(red)',
    removeId: 'remove-test.allthethings()-t-shirt-(red)',
    titleLink: 'item-3-title-link',
  },
};

const PRODUCT_LIST = Object.values(PRODUCTS);
const PRODUCT_BY_NAME = Object.fromEntries(PRODUCT_LIST.map((p) => [p.name, p]));

// Expected standard_user catalog baseline and sorting results (TC-08, TC-11..TC-14).
const SORT_CASES = [
  {
    tc: 'TC-11',
    value: 'az',
    label: 'Name (A to Z)',
    expectedNames: [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ],
  },
  {
    tc: 'TC-12',
    value: 'za',
    label: 'Name (Z to A)',
    expectedNames: [
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ],
  },
  {
    tc: 'TC-13',
    value: 'lohi',
    label: 'Price (low to high)',
    expectedNames: [
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ],
  },
  {
    tc: 'TC-14',
    value: 'hilo',
    label: 'Price (high to low)',
    expectedNames: [
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Backpack',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Bike Light',
      'Sauce Labs Onesie',
    ],
  },
];

const CUSTOMER = {
  firstName: 'QA',
  lastName: 'Tester',
  postalCode: '12345',
};

const WHITESPACE_CUSTOMER = {
  firstName: '   ',
  lastName: '   ',
  postalCode: '   ',
};

const SORT_SELECTOR = '[data-test="product-sort-container"]';

const ERRORS = {
  invalidCredentials:
    'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  protectedInventory:
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
};

const CHECKOUT_TOTALS = {
  backpackAndBikeLight: {
    tc: 'TC-28',
    productKeys: ['backpack', 'bikeLight'],
    subtotal: 'Item total: $39.98',
    tax: 'Tax: $3.20',
    total: 'Total: $43.18',
  },
  threeItems: {
    tc: 'TC-29',
    productKeys: ['backpack', 'bikeLight', 'onesie'],
    subtotal: 'Item total: $47.97',
    tax: 'Tax: $3.84',
    total: 'Total: $51.81',
  },
};

module.exports = {
  BASE_URL,
  PASSWORD,
  USERS,
  PRODUCTS,
  PRODUCT_LIST,
  PRODUCT_BY_NAME,
  SORT_CASES,
  CUSTOMER,
  WHITESPACE_CUSTOMER,
  SORT_SELECTOR,
  ERRORS,
  CHECKOUT_TOTALS,
};
