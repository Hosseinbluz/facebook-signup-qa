# Test Scenarios — SauceDemo (Swag Labs)

- **Target:** https://www.saucedemo.com/
- **Scope:** Authentication, catalog, sorting, product details, cart, checkout, form validation, order confirmation, session behavior, and cross-user behavior.
- **Source of expected behavior:** Standard e-commerce expectations plus baseline behavior observed on `standard_user`; any unverified requirement is called out as a coverage gap rather than assumed.
- **Total scenarios:** 16
- **Total test cases:** 36 (see `test-cases.md`)

| Scenario ID | Area | Priority | Scenario | Covered test cases |
|---|---|---|---|---|
| SC-01 | Authentication | P0 | A valid demo user can log in and reach the product inventory. | TC-01 |
| SC-02 | Authentication | P0 | Invalid, empty, and locked-out login attempts are rejected with clear error messages and no session access. | TC-02, TC-03, TC-04, TC-05, TC-06 |
| SC-03 | Session / logout | P0 | Logout ends the authenticated session and unauthenticated users cannot access protected inventory routes. | TC-07 |
| SC-04 | Catalog | P1 | The inventory lists all products with complete, valid display data and add-to-cart controls. | TC-08 |
| SC-05 | Sorting | P1 | Each of the four sort options orders the catalog correctly by name or price. | TC-11, TC-12, TC-13, TC-14 |
| SC-06 | Product details | P1 | Selecting a product opens a detail view consistent with the catalog data, and Back to products restores the catalog. | TC-09, TC-10 |
| SC-07 | Cart add/remove | P0 | Adding and removing products updates the cart badge, cart contents, and button state consistently. | TC-15, TC-16, TC-17, TC-22 |
| SC-08 | Cart contents | P1 | Cart lines preserve catalog names, prices, descriptions, and quantity 1 per added product. | TC-18 |
| SC-09 | Cart state persistence / reset | P1 | Cart state survives reload and navigation, and Reset App State clears both storage and visible UI state. | TC-19, TC-20, TC-21 |
| SC-10 | Checkout validation | P0 | Checkout customer-information validation rejects missing or blank values and accepts valid synthetic data. | TC-23, TC-24, TC-25, TC-26, TC-27 |
| SC-11 | Checkout overview / totals | P0 | The overview shows the selected items, payment/shipping information, and mathematically correct subtotal, tax, and total. | TC-28, TC-29 |
| SC-12 | Order completion | P0 | Finishing checkout produces the confirmation page and clears the cart; Back Home returns to an empty-cart inventory. | TC-30 |
| SC-13 | Empty-cart boundary | P1 | Checkout is not allowed to create an order when the cart contains no items. | TC-31 |
| SC-14 | Cross-user catalog behavior | P1 | Other demo personas should not display broken product media or incorrect catalog prices, and sorting should remain functional. | TC-32, TC-33, TC-36 |
| SC-15 | Cross-user cart isolation | P1 | A cart created by one demo user must not be inherited by a different demo user after logout/login in the same browser. | TC-34 |
| SC-16 | Cross-user checkout behavior | P1 | Checkout completion works for another demo persona in the same way as the standard baseline. | TC-35 |
