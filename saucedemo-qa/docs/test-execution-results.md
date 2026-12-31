# Test Execution Results — SauceDemo (Swag Labs)

- **Execution date:** 2026-12-31
- **Target:** https://www.saucedemo.com/
- **Tool:** Playwright MCP browser interaction (Chrome); direct DOM assertions executed inside the MCP session.
- **Source documents:** `application-analysis.md`, `test-scenarios.md`, `test-cases.md`
- **Evidence:** `saucedemo-qa/docs/evidence/` (screenshots and snapshots)
- **Test data:** synthetic/demo data only; see `test-cases.md`.

## 1. Executive Summary

| Metric | Value |
|---|---:|
| Total scenarios | 16 |
| Total test cases | 36 |
| Executed test cases | 36 |
| Passed | 28 |
| Failed | 8 |
| Blocked | 0 |
| Not Run | 0 |
| Not Applicable | 0 |
| Execution success rate | 77.78% (28 / 36) |
| Confirmed defects | 9 (derived from 8 failing test cases; TC-35 exposes two symptoms) |
| Confirmed defects by severity | High: 3 · Medium: 5 · Low: 1 |

> **Note on TC-10:** The first MCP run of TC-10 hit a test-script selector race (the locator matched six inventory elements during a client-side transition; URL was already on the detail route). It was corrected to wait for the detail-page-specific `.inventory_details_name` / `.inventory_details_price` elements and re-executed. The final result was **PASS** (6/6 detail pages matched). This was a test-script defect, not a product defect.

## 2. Status Legend and Classification

- **PASS** — automated assertions confirmed the expected result.
- **FAIL** — the application behavior differed from the expected result; a defect was reproduced and documented.
- **BLOCKED** — could not be executed due to an external restriction.
- **NOT RUN** — not executed.
- **NOT APPLICABLE** — not relevant.

### Confirmed defect IDs mapped to failing tests

| Defect ID | Test case | Summary | Severity |
|---|---|---|---|
| DEF-01 | TC-21 | Reset App State clears storage/badge but leaves product button as `Remove` until reload | Low |
| DEF-02 | TC-26 | Whitespace-only customer information is accepted and advances to overview | Medium |
| DEF-03 | TC-31 | Empty cart can proceed through checkout and produce `$0.00` order confirmation | Medium |
| DEF-04 | TC-32 | `problem_user` inventory displays the same 404 placeholder image for all 6 products | Medium |
| DEF-05 | TC-33 | `problem_user` sorting has no effect on product order | Medium |
| DEF-06 | TC-34 | Cart created by standard_user is inherited by problem_user after logout/login | High |
| DEF-07 | TC-35 | `error_user` cannot retain typed text in the Last Name field | High |
| DEF-08 | TC-35 | `error_user` **Finish** button does not advance to order confirmation | High |
| DEF-09 | TC-36 | `visual_user` displays incorrect product prices that differ from the catalog baseline | Medium |

## 3. Scenario Coverage

| Scenario | Title | Test cases | Result |
|---|---|---|---|
| SC-01 | Successful login | TC-01 | 1 PASS |
| SC-02 | Invalid/empty/locked login handling | TC-02–TC-06 | 5 PASS |
| SC-03 | Logout and protected route | TC-07 | 1 PASS |
| SC-04 | Inventory catalog | TC-08 | 1 PASS |
| SC-05 | Sorting | TC-11–TC-14 | 4 PASS |
| SC-06 | Product details | TC-09, TC-10 | 2 PASS |
| SC-07 | Cart add/remove/navigation | TC-15–TC-17, TC-22 | 4 PASS |
| SC-08 | Cart contents/price consistency | TC-18 | 1 PASS |
| SC-09 | Persistence/reset | TC-19–TC-21 | 2 PASS, 1 FAIL |
| SC-10 | Checkout validation | TC-23–TC-27 | 4 PASS, 1 FAIL |
| SC-11 | Overview and calculations | TC-28–TC-29 | 2 PASS |
| SC-12 | Order completion | TC-30 | 1 PASS |
| SC-13 | Empty-cart boundary | TC-31 | 1 FAIL |
| SC-14 | Cross-user catalog behavior | TC-32–TC-33, TC-36 | 3 FAIL |
| SC-15 | Cross-user cart isolation | TC-34 | 1 FAIL |
| SC-16 | Cross-user checkout behavior | TC-35 | 1 FAIL |

## 4. Detailed Execution Results

### 4.1 Authentication and Session (TC-01–TC-07)

| ID | Scenario | Priority | Status | Actual result |
|---|---|---|---|---|
| TC-01 | SC-01 | P0 | **PASS** | `standard_user` redirected to `https://www.saucedemo.com/inventory.html`; heading `Products`; no error banner. |
| TC-02 | SC-02 | P0 | **PASS** | Stayed on login page; error `Epic sadface: Username and password do not match any user in this service`. |
| TC-03 | SC-02 | P1 | **PASS** | Stayed on login page; same invalid-credentials error as TC-02. |
| TC-04 | SC-02 | P1 | **PASS** | Stayed on login page; error `Epic sadface: Username is required`. |
| TC-05 | SC-02 | P1 | **PASS** | Stayed on login page; error `Epic sadface: Password is required`. |
| TC-06 | SC-02 | P0 | **PASS** | Stayed on login page; error `Epic sadface: Sorry, this user has been locked out.`; inventory was not rendered. Evidence: `evidence/screenshots/10-locked-out-user-error.png`. |
| TC-07 | SC-03 | P0 | **PASS** | Logout returned to `https://www.saucedemo.com/`. Direct navigation to `/inventory.html` redirected to `/` and showed `Epic sadface: You can only access '/inventory.html' when you are logged in.`; inventory count 0. |

### 4.2 Catalog, Sorting, and Product Details (TC-08–TC-14)

| ID | Scenario | Priority | Status | Actual result |
|---|---|---|---|---|
| TC-08 | SC-04 | P1 | **PASS** | 6 products rendered; names and prices matched baseline; all 6 images had `naturalWidth > 0`; all buttons read `Add to cart`. |
| TC-09 | SC-06 | P1 | **PASS** | `item-4-title-link` opened `/inventory-item.html?id=4`; name `Sauce Labs Backpack`; price `$29.99`; description and image present; `Add to cart` and `Back to products` visible; Back returned to `/inventory.html`. Evidence: `evidence/screenshots/03-product-detail-backpack.png`. |
| TC-10 | SC-06 | P1 | **PASS** (retry after selector fix) | All 6 product detail pages matched inventory names and prices; all Back links worked. Mismatches: 0. |
| TC-11 | SC-05 | P1 | **PASS** | `az` order: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings() T-Shirt (Red). |
| TC-12 | SC-05 | P1 | **PASS** | `za` order: Test.allTheThings() T-Shirt (Red), Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack. |
| TC-13 | SC-05 | P1 | **PASS** | `lohi` prices: `$7.99`, `$9.99`, `$15.99`, `$15.99`, `$29.99`, `$49.99` (Onesie, Bike Light, Bolt T-Shirt, Test T-Shirt, Backpack, Fleece Jacket). |
| TC-14 | SC-05 | P1 | **PASS** | `hilo` prices: `$49.99`, `$29.99`, `$15.99`, `$15.99`, `$9.99`, `$7.99` (Fleece Jacket, Backpack, Bolt T-Shirt, Test T-Shirt, Bike Light, Onesie). |

### 4.3 Cart and State (TC-15–TC-22)

| ID | Scenario | Priority | Status | Actual result |
|---|---|---|---|---|
| TC-15 | SC-07 | P0 | **PASS** | After adding Backpack: badge `1`; Backpack button `Remove`; `localStorage['cart-contents'] = "[4]"`. |
| TC-16 | SC-07 | P0 | **PASS** | After adding Backpack + Bike Light: badge `2`; storage `"[4,0]"`; both buttons `Remove`; cart listed Backpack (`$29.99`) and Bike Light (`$9.99`). Evidence: `evidence/screenshots/04-cart-two-items.png`. |
| TC-17 | SC-07 | P1 | **PASS** | Removing Backpack from cart left only Bike Light (`$9.99`); badge `1`; storage `"[0]"`. |
| TC-18 | SC-08 | P1 | **PASS** | Cart lines: Backpack and Bike Light; each quantity `1`; prices `$29.99` / `$9.99`; descriptions matched inventory descriptions exactly. |
| TC-19 | SC-09 | P1 | **PASS** | Before/after reload: badge `1`, storage `"[4]"`, Backpack button `Remove` remained consistent. |
| TC-20 | SC-09 | P1 | **PASS** | After Backpack detail -> Back to products -> cart: badge `1` on detail and inventory; cart contained Backpack. |
| TC-21 | SC-09 | P1 | **FAIL** | Before reset: badge `1`, storage `"[4]"`, button `Remove`. After Reset App State: badge `null`, storage `null`, **but button still `Remove`** (`remove-sauce-labs-backpack`). After a manual reload, storage/badge stayed null and button changed to `Add to cart`. Confirmed **DEF-01**. Evidence: `evidence/screenshots/13-reset-app-state-stale-button.png`. |
| TC-22 | SC-07 | P1 | **PASS** | Continue Shopping returned to `/inventory.html`; badge `1`; Backpack button `Remove`; storage `"[4]"`. |

### 4.4 Checkout Validation and Overview (TC-23–TC-29)

| ID | Scenario | Priority | Status | Actual result |
|---|---|---|---|---|
| TC-23 | SC-10 | P0 | **PASS** | Empty submit stayed on `/checkout-step-one.html`; error `Error: First Name is required`; all three inputs had `error` class. Evidence: `evidence/screenshots/05-checkout-empty-validation.png`. |
| TC-24 | SC-10 | P1 | **PASS** | First name + zip only: error `Error: Last Name is required`; stayed on step 1. |
| TC-25 | SC-10 | P1 | **PASS** | First + last name only: error `Error: Postal Code is required`; stayed on step 1. |
| TC-26 | SC-10 | P1 | **FAIL** | Three-space values in all three fields advanced to `/checkout-step-two.html` with no error. Overview showed Backpack, item total `$29.99`, tax `$2.40`, total `$32.39`. Confirmed **DEF-02**. Evidence: `evidence/screenshots/14-whitespace-checkout-accepted.png`. |
| TC-27 | SC-10/SC-11 | P0 | **PASS** | `QA` / `Tester` / `12345` advanced to `/checkout-step-two.html`; heading `Checkout: Overview`; no error banner. |
| TC-28 | SC-11 | P0 | **PASS** | Overview listed Backpack `$29.99` and Bike Light `$9.99`, quantity `1` each; payment `SauceCard #31337`; shipping `Free Pony Express Delivery!`; `Item total: $39.98`, `Tax: $3.20`, `Total: $43.18`. Evidence: `evidence/screenshots/06-checkout-overview.png`. |
| TC-29 | SC-11 | P1 | **PASS** | Three items (Backpack + Bike Light + Onesie): `Item total: $47.97`, `Tax: $3.84`, `Total: $51.81` (8% tax rounded to 2 decimals). |

### 4.5 Order Completion and Boundary (TC-30–TC-31)

| ID | Scenario | Priority | Status | Actual result |
|---|---|---|---|---|
| TC-30 | SC-12 | P0 | **PASS** | Finish navigated to `/checkout-complete.html`; `Thank you for your order!`; cart storage `null`, badge `null`. Back Home returned to `/inventory.html`; storage/badge `null`; all 6 buttons `Add to cart`. Evidence: `evidence/screenshots/07-order-confirmation.png`. |
| TC-31 | SC-13 | P1 | **FAIL** | Empty cart showed 0 items but still displayed a `Checkout` button. Flow advanced to step 1, step 2 overview with 0 items and `Item total: $0`, `Tax: $0.00`, `Total: $0.00`, then **Finish** produced `/checkout-complete.html` with `Thank you for your order!`. Confirmed **DEF-03**. Evidence: `evidence/screenshots/15-empty-cart-overview.png`, `evidence/screenshots/16-empty-cart-order-confirmation.png`. |

### 4.6 Cross-User Behavior (TC-32–TC-36)

| ID | Scenario | Priority | Status | Actual result |
|---|---|---|---|---|
| TC-32 | SC-14 | P1 | **FAIL** | `problem_user` inventory: all 6 product images used the same `/assets/sl-404-Cq1a9k9X.jpg` (600px placeholder, loaded) instead of product-specific assets. Confirmed **DEF-04**. Evidence: `evidence/screenshots/08-problem-user-inventory.png`. |
| TC-33 | SC-14 | P1 | **FAIL** | `problem_user` order stayed A-Z baseline for `az`, `za`, `lohi`, and `hilo`; mismatches for `za`, `lohi`, `hilo`. Confirmed **DEF-05**. Evidence: `evidence/screenshots/17-problem-user-sort-price-high-low.png`. |
| TC-34 | SC-15 | P1 | **FAIL** | `standard_user` had badge `1`, storage `"[4]"`. After logout storage remained `"[4]"`. After log in as `problem_user`: badge `1`, storage `"[4]"`, cart contained `Sauce Labs Backpack` `$29.99`. Confirmed **DEF-06**. Evidence: `evidence/screenshots/09-problem-user-cross-user-cart.png`. |
| TC-35 | SC-16 | P1 | **FAIL** | After typing, fields were First `QA`, Last `""` (empty), Zip `12345`. Continue still advanced to `/checkout-step-two.html` without error. On overview, clicking **Finish** left URL at `/checkout-step-two.html`, no confirmation header, Finish still visible. Confirmed **DEF-07** (Last Name input not retained) and **DEF-08** (Finish no-op). Evidence: `evidence/screenshots/18-error-user-lastname-empty.png`, `evidence/screenshots/11-error-user-checkout-finish-noop.png`. |
| TC-36 | SC-14 | P1 | **FAIL** | `visual_user` displayed Backpack `$16`, Bike Light `$7.52`, Bolt T-Shirt `$89.75`, Fleece Jacket `$18.86`, Onesie `$8.29`, Test T-Shirt `$41.29`; all 6 differed from baseline (`$29.99`, `$9.99`, `$15.99`, `$49.99`, `$7.99`, `$15.99`). Confirmed **DEF-09**. Evidence: `evidence/screenshots/12-visual-user-inventory.png`. |

## 5. Confirmed Defects vs Expected Behavior vs Limitations vs Unverified

### Confirmed defects (reproduced above)

DEF-01 through DEF-09; details in `defect-reports.md`.

### Expected application behavior (not defects)

- `locked_out_user` is intentionally rejected with a lockout message; this is expected demo behavior and passed TC-06.
- Invalid/empty login errors and unauthenticated route protection behaved as expected.
- `performance_glitch_user` is listed on the login page as a demo persona; its slower behavior was not evaluated and is not reported as a defect.

### Test limitations

- Execution was browser-only on Chrome through Playwright MCP; no Firefox/WebKit or mobile viewport run.
- Accessibility (keyboard-only, screen-reader, contrast) was not formally tested.
- `Generate PDF order` was observed as a button but its output was not downloaded or validated.
- Checkout Cancel behavior, multi-tab concurrency, network failure/retry behavior, and browser back/forward were not covered by formal test cases.
- No API/backend or security testing (no credential stuffing, no storage tampering, no CAPTCHA/OTP/authentication-control bypass).
- `performance_glitch_user` timing behavior was not measured.

### Unverified observations (not counted as defects)

- Earlier exploratory inspection of `visual_user` showed different displayed prices than the formal run (for example Backpack appeared as `$28.82` in one exploratory check and `$16` in formal TC-36). The confirmed finding is the baseline mismatch; the exact reason for variation between sessions was not investigated.
- Console error logs were emitted on parts of the flow, but no console-error assertion was part of the test cases; they are not reported as defects here.
- Saucedemo appears designed to seed persona-specific faults; these findings are reported as confirmed deviations from the `standard_user` baseline in this authorized demo target, not as production vulnerabilities.

## 6. Coverage Gaps and Recommendations

1. Add automated regression coverage for the 28 passing cases (see `saucedemo-qa/tests`).
2. Fix or explicitly document the demo-persona faults:
   - Scope cart state per authenticated user or clear cart on logout (DEF-06).
   - Prevent checkout when cart is empty (DEF-03).
   - Validate trimmed values in checkout form (DEF-02).
   - Repair `problem_user` images/sorting (DEF-04, DEF-05).
   - Repair `error_user` Last Name input and Finish transition (DEF-07, DEF-08).
   - Use baseline prices for `visual_user` (DEF-09).
   - Synchronize product button state after Reset App State (DEF-01).
3. Add cross-browser/mobile, accessibility, PDF order validation, Cancel flows, and network-failure tests in a follow-up iteration.

## 7. Evidence Index

All paths are relative to `saucedemo-qa/docs/evidence/`:

- `screenshots/01-login-page.png`
- `screenshots/02-inventory-standard-user.png`
- `screenshots/03-product-detail-backpack.png`
- `screenshots/04-cart-two-items.png`
- `screenshots/05-checkout-empty-validation.png`
- `screenshots/06-checkout-overview.png`
- `screenshots/07-order-confirmation.png` (updated during formal TC-30)
- `screenshots/08-problem-user-inventory.png` (updated during formal TC-32)
- `screenshots/09-problem-user-cross-user-cart.png` (updated during formal TC-34)
- `screenshots/10-locked-out-user-error.png`
- `screenshots/11-error-user-checkout-finish-noop.png` (formal TC-35)
- `screenshots/12-visual-user-inventory.png` (updated during formal TC-36)
- `screenshots/13-reset-app-state-stale-button.png` (updated during formal TC-21 probe)
- `screenshots/14-whitespace-checkout-accepted.png` (formal TC-26)
- `screenshots/15-empty-cart-overview.png` (formal TC-31)
- `screenshots/16-empty-cart-order-confirmation.png` (formal TC-31)
- `screenshots/17-problem-user-sort-price-high-low.png` (formal TC-33)
- `screenshots/18-error-user-lastname-empty.png` (formal TC-35 probe)
- `snapshots/01-login-page.md`
- `snapshots/02-inventory-standard-user.md`
- `execution-mcp-results.json` (structured execution log)
- `automation/playwright-results.json` (full Playwright Test result for the repeatable automation run)
- `automation/automation-console.log`
- `automation/screenshots/TC-21-failure.png`
- `automation/screenshots/TC-26-failure.png`
- `automation/screenshots/TC-31-failure.png`
- `automation/screenshots/TC-32-failure.png`
- `automation/screenshots/TC-33-failure.png`
- `automation/screenshots/TC-34-failure.png`
- `automation/screenshots/TC-35-failure.png`
- `automation/screenshots/TC-36-failure.png`

## 8. Automated Repeatability Summary

A repeatable Playwright Test suite was added under `saucedemo-qa/tests/` and executed after the MCP pass. Final automated run: **34 test runs covering all 36 manual test cases; 26 passed, 8 failed, 0 skipped; duration 175.9 s**. The 8 failing automated runs map 1:1 to the 8 failing manual test cases and the 9 confirmed defects (TC-35 reports DEF-07 and DEF-08 in one run). Full details, including one corrected test-script image-load timing issue (TC-08, final PASS), are in `automation-results.md`.

Automation requirements met:
- `data-test`-based locators in `tests/helpers/saucedemo.js` and spec files.
- Explicit assertions and `expect.poll` for async UI state; no arbitrary sleeps in automated tests.
- Fresh browser context per test; tests are independent.
- Failure screenshots, videos, and traces retained via `playwright.config.js`; local artifacts are under `saucedemo-qa/test-results/artifacts/`.
- Test data separated into `test-data/saucedemo.data.js`.

