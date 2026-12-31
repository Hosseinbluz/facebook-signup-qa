# Defect Reports — SauceDemo (Swag Labs)

- **Target:** https://www.saucedemo.com/
- **Execution date:** 2026-12-31
- **Browser/tooling:** Chrome via Playwright MCP; default viewport.
- **Baseline:** `standard_user` expected e-commerce behavior, as documented in `application-analysis.md` and `test-cases.md`.
- **Context note:** SauceDemo is an authorized demo application that intentionally exposes demo personas with seeded faults (`problem_user`, `error_user`, `visual_user`). Findings below are confirmed deviations from the standard baseline in this environment; they are documented as defects for the QA challenge and should not be assumed to be production vulnerabilities.

## Summary

| ID | Severity | Priority | Test | Title | Status |
|---|---|---|---|---|---|
| DEF-01 | Low | P3 | TC-21 | Reset App State leaves product button as Remove until reload | Confirmed |
| DEF-02 | Medium | P2 | TC-26 | Whitespace-only customer information accepted at checkout | Confirmed |
| DEF-03 | Medium | P2 | TC-31 | Empty cart allowed through checkout to $0 order | Confirmed |
| DEF-04 | Medium | P2 | TC-32 | `problem_user` inventory shows identical 404 placeholder for all product images | Confirmed |
| DEF-05 | Medium | P2 | TC-33 | `problem_user` sorting does not reorder products | Confirmed |
| DEF-06 | High | P1 | TC-34 | Cart data leaks from standard_user to problem_user after logout/login | Confirmed |
| DEF-07 | High | P1 | TC-35 | `error_user` Last Name field does not retain typed input | Confirmed |
| DEF-08 | High | P1 | TC-35 | `error_user` Finish button does not advance to order confirmation | Confirmed |
| DEF-09 | Medium | P2 | TC-36 | `visual_user` displays catalog prices inconsistent with baseline | Confirmed |

---

## DEF-01 — Reset App State leaves product button as `Remove` until reload

- **Severity / Priority:** Low / P3
- **Test case:** TC-21 (SC-09)
- **Preconditions:** Logged in as `standard_user`; Backpack added to cart.
- **Steps to reproduce:**
  1. On `/inventory.html`, add `Sauce Labs Backpack` to the cart.
  2. Open the navigation menu and click **Reset App State**.
  3. Without reloading, inspect the Backpack button, cart badge, and `localStorage['cart-contents']`.
  4. Reload the page and recheck.
- **Expected:** After reset, badge disappears, `cart-contents` is cleared, and the Backpack button immediately changes to `Add to cart`.
- **Actual:** Badge disappears and `cart-contents` is `null`, but Backpack button remains `Remove` (`data-test="remove-sauce-labs-backpack"`). After a manual reload it becomes `Add to cart`.
- **Evidence:** `evidence/screenshots/13-reset-app-state-stale-button.png`
- **Impact:** Misleading UI state after reset; user may click Remove for an item that is no longer in the cart until reload.

## DEF-02 — Whitespace-only customer information accepted at checkout

- **Severity / Priority:** Medium / P2
- **Test case:** TC-26 (SC-10)
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack; on `/checkout-step-one.html`.
- **Steps to reproduce:**
  1. Enter three spaces in First Name, Last Name, and Zip/Postal Code.
  2. Click **Continue**.
- **Expected:** Whitespace-only values are treated as blank and rejected with required-field validation; user stays on step 1.
- **Actual:** Form advanced to `/checkout-step-two.html` with no error. Overview displayed Backpack with item total `$29.99`, tax `$2.40`, total `$32.39`.
- **Evidence:** `evidence/screenshots/14-whitespace-checkout-accepted.png`
- **Impact:** Data-quality/validation gap; invalid customer information can enter the order flow.

## DEF-03 — Empty cart allowed through checkout to $0 order

- **Severity / Priority:** Medium / P2
- **Test case:** TC-31 (SC-13)
- **Preconditions:** Logged in as `standard_user`; empty cart.
- **Steps to reproduce:**
  1. Open cart (`/cart.html`). Observe 0 items and a visible **Checkout** button.
  2. Click **Checkout**; fill `QA` / `Tester` / `12345`; click **Continue**.
  3. Observe overview; click **Finish**.
- **Expected:** Checkout should be blocked for an empty cart; no `$0` order should be completed.
- **Actual:** Checkout advances to step 1 and step 2 with 0 items and `Item total: $0`, `Tax: $0.00`, `Total: $0.00`; Finish produced `/checkout-complete.html` with `Thank you for your order!`.
- **Evidence:** `evidence/screenshots/15-empty-cart-overview.png`, `evidence/screenshots/16-empty-cart-order-confirmation.png`
- **Impact:** Business-logic defect; permits meaningless zero-value order confirmation.

## DEF-04 — `problem_user` inventory displays identical 404 placeholder for all product images

- **Severity / Priority:** Medium / P2
- **Test case:** TC-32 (SC-14)
- **Preconditions:** Logged in as `problem_user`; on `/inventory.html`.
- **Steps to reproduce:**
  1. Log in as `problem_user` / `secret_sauce`.
  2. Inspect the `src` attributes and rendered images of all 6 product cards.
- **Expected:** Six valid, product-specific product images load successfully (as they do for `standard_user`).
- **Actual:** All 6 products reference the same `/assets/sl-404-Cq1a9k9X.jpg` placeholder (600px natural width).
- **Evidence:** `evidence/screenshots/08-problem-user-inventory.png`
- **Impact:** Product cards appear identical/broken for this persona; customers cannot visually distinguish products.

## DEF-05 — `problem_user` sorting does not reorder products

- **Severity / Priority:** Medium / P2
- **Test case:** TC-33 (SC-14)
- **Preconditions:** Logged in as `problem_user`; on `/inventory.html`.
- **Steps to reproduce:**
  1. Select each sort option: Name A-Z, Name Z-A, Price low-high, Price high-low.
  2. Record the visible product order after each selection.
- **Expected:** Each option reorders products according to `test-cases.md` (for example Z-A starts with `Test.allTheThings() T-Shirt (Red)` and low-high starts with `Sauce Labs Onesie`).
- **Actual:** All four sort options left the order identical to A-Z: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings() T-Shirt (Red).
- **Evidence:** `evidence/screenshots/17-problem-user-sort-price-high-low.png`
- **Impact:** Sorting feature is non-functional for this persona; users cannot locate products by price/name order.

## DEF-06 — Cart data leaks from standard_user to problem_user after logout/login

- **Severity / Priority:** High / P1
- **Test case:** TC-34 (SC-15)
- **Preconditions:** Browser session; no existing cart. `standard_user` adds Backpack (`cart-contents = "[4]"`).
- **Steps to reproduce:**
  1. Log in as `standard_user`, add `Sauce Labs Backpack` (badge `1`).
  2. Open menu -> **Logout**.
  3. Log in as `problem_user` / `secret_sauce`.
  4. Observe cart badge/storage and open `/cart.html`.
- **Expected:** New user starts with an empty cart; previous user's cart is not visible.
- **Actual:** After logout storage still contained `[4]`. After `problem_user` logged in: badge `1`, storage `[4]`, cart page contained Backpack `$29.99`.
- **Evidence:** `evidence/screenshots/09-problem-user-cross-user-cart.png`
- **Impact:** Cross-user state isolation failure; a user can inherit another user's cart contents in the same browser. In a multi-user environment this is a privacy/data-leak risk.

## DEF-07 — `error_user` Last Name field does not retain typed input

- **Severity / Priority:** High / P1
- **Test case:** TC-35 (SC-16)
- **Preconditions:** Logged in as `error_user`; Backpack in cart; on `/checkout-step-one.html`.
- **Steps to reproduce:**
  1. Enter `QA` in First Name.
  2. Type `Tester` into Last Name (character-level typing or fill).
  3. Enter `12345` in Zip/Postal Code.
  4. Read field values before submitting.
- **Expected:** Last Name displays `Tester`.
- **Actual:** First Name = `QA`, Last Name = `""` (empty), Zip = `12345`. Both `pressSequentially('Tester')` and `fill('Tester')` left the field empty.
- **Evidence:** `evidence/screenshots/18-error-user-lastname-empty.png`
- **Impact:** Checkout customer information cannot be entered correctly for this persona; blocks completion of required data entry.

## DEF-08 — `error_user` Finish button does not advance to order confirmation

- **Severity / Priority:** High / P1
- **Test case:** TC-35 (SC-16)
- **Preconditions:** Logged in as `error_user`; Backpack in cart; valid flow reached `/checkout-step-two.html` after Continue.
- **Steps to reproduce:**
  1. Reach Checkout Overview as `error_user`.
  2. Click **Finish**.
  3. Observe URL, confirmation header, and presence of Finish button.
- **Expected:** Navigates to `/checkout-complete.html` and shows `Thank you for your order!`.
- **Actual:** URL remained `/checkout-step-two.html`; no confirmation header; Finish button remained visible.
- **Evidence:** `evidence/screenshots/11-error-user-checkout-finish-noop.png`
- **Impact:** Order completion is blocked for this persona; user cannot complete checkout.

## DEF-09 — `visual_user` displays catalog prices inconsistent with baseline

- **Severity / Priority:** Medium / P2
- **Test case:** TC-36 (SC-14)
- **Preconditions:** Logged in as `visual_user`; on `/inventory.html`.
- **Steps to reproduce:**
  1. Log in as `visual_user` / `secret_sauce`.
  2. Read all 6 product names and prices.
  3. Compare with the `standard_user` catalog baseline.
- **Expected:** Prices match baseline: Backpack `$29.99`, Bike Light `$9.99`, Bolt T-Shirt `$15.99`, Fleece Jacket `$49.99`, Onesie `$7.99`, Test T-Shirt `$15.99`.
- **Actual (formal TC-36 run):** Backpack `$16`, Bike Light `$7.52`, Bolt T-Shirt `$89.75`, Fleece Jacket `$18.86`, Onesie `$8.29`, Test T-Shirt `$41.29` — all 6 differ from baseline.
- **Additional observation:** An earlier exploratory session showed different values again (for example Backpack `$28.82`, Bike Light `$71.87`); the exact variation mechanism was not investigated. The confirmed defect is the mismatch against baseline.
- **Evidence:** `evidence/screenshots/12-visual-user-inventory.png`
- **Impact:** Incorrect pricing presentation; could cause customer distrust or wrong purchasing decisions.
