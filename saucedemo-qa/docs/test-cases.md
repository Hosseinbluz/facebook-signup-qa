# Test Cases — SauceDemo (Swag Labs)

- **Target:** https://www.saucedemo.com/
- **Total scenarios:** 16
- **Total test cases:** 36
- **Execution status legend (used in execution results):** `PASS`, `FAIL`, `BLOCKED`, `NOT RUN`, `NOT APPLICABLE`
- **Safety rule:** Synthetic/demo data only. No real account, no security-control bypass, no CAPTCHA/OTP/authentication-control circumvention, no backend or API attacks.

## Synthetic Test Data

| Data item | Value |
|---|---|
| Standard user | `standard_user` / `secret_sauce` |
| Locked user | `locked_out_user` / `secret_sauce` |
| Problem user | `problem_user` / `secret_sauce` |
| Error user | `error_user` / `secret_sauce` |
| Visual user | `visual_user` / `secret_sauce` |
| Invalid username | `no_such_user` / `secret_sauce` |
| Invalid password | `standard_user` / `wrong_pass` |
| Checkout customer | First `QA`, Last `Tester`, Zip `12345` |
| Boundary whitespace customer | First `   `, Last `   `, Zip `   ` (three spaces each) |

### Catalog Baseline (standard_user)

| Product | Price | ID |
|---|---:|---:|
| Sauce Labs Backpack | $29.99 | 4 |
| Sauce Labs Bike Light | $9.99 | 0 |
| Sauce Labs Bolt T-Shirt | $15.99 | 1 |
| Sauce Labs Fleece Jacket | $49.99 | 5 |
| Sauce Labs Onesie | $7.99 | 2 |
| Test.allTheThings() T-Shirt (Red) | $15.99 | 3 |

## Detailed Test Cases

### TC-01 — Valid login with standard_user
- **Scenario:** SC-01
- **Priority:** P0
- **Title:** Standard demo user logs in successfully
- **Preconditions:** Logged out; login page loaded at `https://www.saucedemo.com/`.
- **Steps:** 1. Enter username `standard_user`. 2. Enter password `secret_sauce`. 3. Click **Login**.
- **Expected result:** User is redirected to `/inventory.html`; page heading `Products` is visible; no login error banner is present.
- **Test data:** `standard_user` / `secret_sauce`.

### TC-02 — Invalid password is rejected
- **Scenario:** SC-02
- **Priority:** P0
- **Title:** Valid username with wrong password fails
- **Preconditions:** Logged out; login page loaded.
- **Steps:** 1. Enter `standard_user`. 2. Enter `wrong_pass`. 3. Click **Login**.
- **Expected result:** Stays on login page; error banner shows `Epic sadface: Username and password do not match any user in this service`; no authenticated navigation occurs.
- **Test data:** `standard_user` / `wrong_pass`.

### TC-03 — Unknown username is rejected
- **Scenario:** SC-02
- **Priority:** P1
- **Title:** Unknown username with valid password fails
- **Preconditions:** Logged out; login page loaded.
- **Steps:** 1. Enter `no_such_user`. 2. Enter `secret_sauce`. 3. Click **Login**.
- **Expected result:** Stays on login page; error banner shows `Epic sadface: Username and password do not match any user in this service`.
- **Test data:** `no_such_user` / `secret_sauce`.

### TC-04 — Empty username and password validation
- **Scenario:** SC-02
- **Priority:** P1
- **Title:** Empty login form is rejected
- **Preconditions:** Logged out; login page loaded.
- **Steps:** 1. Leave username and password empty. 2. Click **Login**.
- **Expected result:** Stays on login page; error banner shows `Epic sadface: Username is required`.
- **Test data:** Empty username, empty password.

### TC-05 — Empty password validation
- **Scenario:** SC-02
- **Priority:** P1
- **Title:** Username present with empty password is rejected
- **Preconditions:** Logged out; login page loaded.
- **Steps:** 1. Enter `standard_user`. 2. Leave password empty. 3. Click **Login**.
- **Expected result:** Stays on login page; error banner shows `Epic sadface: Password is required`.
- **Test data:** `standard_user` / empty password.

### TC-06 — Locked-out user cannot log in
- **Scenario:** SC-02
- **Priority:** P0
- **Title:** Locked-out demo user receives lockout error
- **Preconditions:** Logged out; login page loaded.
- **Steps:** 1. Enter `locked_out_user`. 2. Enter `secret_sauce`. 3. Click **Login**.
- **Expected result:** Stays on login page; error banner shows `Epic sadface: Sorry, this user has been locked out.`; inventory is not accessible.
- **Test data:** `locked_out_user` / `secret_sauce`.

### TC-07 — Logout ends session and protects inventory route
- **Scenario:** SC-03
- **Priority:** P0
- **Title:** Logout returns to login and direct inventory access is blocked
- **Preconditions:** Logged in as `standard_user`; on `/inventory.html`.
- **Steps:** 1. Open the navigation menu. 2. Click **Logout**. 3. Verify landing page. 4. Navigate directly to `/inventory.html`.
- **Expected result:** After logout, login page is shown. Direct navigation to `/inventory.html` redirects to the login page and shows `Epic sadface: You can only access '/inventory.html' when you are logged in.`; inventory is not rendered.
- **Test data:** `standard_user` session; protected URL `/inventory.html`.

### TC-08 — Inventory catalog renders complete product data
- **Scenario:** SC-04
- **Priority:** P1
- **Title:** Standard inventory shows all 6 products with valid data and add controls
- **Preconditions:** Logged in as `standard_user`; on `/inventory.html`.
- **Steps:** 1. Inspect all product cards. 2. Verify count, names, prices, image URLs/load status, and Add to cart buttons.
- **Expected result:** Exactly 6 products are shown; names and prices match the catalog baseline; each product image loads successfully with a non-empty source; each card has an `Add to cart` button.
- **Test data:** Catalog baseline above.

### TC-09 — Product detail matches selected inventory product
- **Scenario:** SC-06
- **Priority:** P1
- **Title:** Backpack detail page is consistent with catalog and returns to inventory
- **Preconditions:** Logged in as `standard_user`; on `/inventory.html`.
- **Steps:** 1. Click `Sauce Labs Backpack`. 2. Verify detail URL, name, description, price, image, and buttons. 3. Click **Back to products**.
- **Expected result:** Detail page opens at `/inventory-item.html?id=4`; name is `Sauce Labs Backpack`; price is `$29.99`; description and image are present; **Add to cart** and **Back to products** are visible. Back returns to `/inventory.html`.
- **Test data:** Sauce Labs Backpack `$29.99`, id `4`.

### TC-10 — All product detail pages match catalog names and prices
- **Scenario:** SC-06
- **Priority:** P1
- **Title:** Every product detail page preserves its catalog name and price
- **Preconditions:** Logged in as `standard_user`; on `/inventory.html` sorted Name (A to Z).
- **Steps:** 1. For each of the 6 products, open its detail page. 2. Compare detail name and price with the catalog baseline. 3. Return to inventory.
- **Expected result:** All 6 detail pages show the same name and price as the inventory grid; all return links work.
- **Test data:** Catalog baseline above.

### TC-11 — Sort Name (A to Z)
- **Scenario:** SC-05
- **Priority:** P1
- **Title:** Name A-Z sorting orders products alphabetically ascending
- **Preconditions:** Logged in as `standard_user`; on `/inventory.html`.
- **Steps:** 1. Select `Name (A to Z)` in the sort dropdown. 2. Read the visible product names in order.
- **Expected result:** Order is: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red).
- **Test data:** Sort value `az`.

### TC-12 — Sort Name (Z to A)
- **Scenario:** SC-05
- **Priority:** P1
- **Title:** Name Z-A sorting orders products alphabetically descending
- **Preconditions:** Logged in as `standard_user`; on `/inventory.html`.
- **Steps:** 1. Select `Name (Z to A)`. 2. Read the visible product names in order.
- **Expected result:** Order is: Test.allTheThings() T-Shirt (Red), Sauce Labs Onesie, Sauce Labs Fleece Jacket, Sauce Labs Bolt T-Shirt, Sauce Labs Bike Light, Sauce Labs Backpack.
- **Test data:** Sort value `za`.

### TC-13 — Sort Price (low to high)
- **Scenario:** SC-05
- **Priority:** P1
- **Title:** Price low-to-high sorting orders products ascending by price
- **Preconditions:** Logged in as `standard_user`; on `/inventory.html`.
- **Steps:** 1. Select `Price (low to high)`. 2. Read visible product names and prices.
- **Expected result:** Prices are non-decreasing: `$7.99` Onesie, `$9.99` Bike Light, `$15.99` Bolt T-Shirt, `$15.99` Test.allTheThings() T-Shirt (Red), `$29.99` Backpack, `$49.99` Fleece Jacket. Equal-priced items may retain their relative order.
- **Test data:** Sort value `lohi`.

### TC-14 — Sort Price (high to low)
- **Scenario:** SC-05
- **Priority:** P1
- **Title:** Price high-to-low sorting orders products descending by price
- **Preconditions:** Logged in as `standard_user`; on `/inventory.html`.
- **Steps:** 1. Select `Price (high to low)`. 2. Read visible product names and prices.
- **Expected result:** Prices are non-increasing: `$49.99` Fleece Jacket, `$29.99` Backpack, `$15.99` Bolt T-Shirt, `$15.99` Test.allTheThings() T-Shirt (Red), `$9.99` Bike Light, `$7.99` Onesie.
- **Test data:** Sort value `hilo`.

### TC-15 — Add a single product to cart
- **Scenario:** SC-07
- **Priority:** P0
- **Title:** Adding Backpack updates cart badge and button
- **Preconditions:** Logged in as `standard_user`; empty cart; on `/inventory.html`.
- **Steps:** 1. Click **Add to cart** on `Sauce Labs Backpack`. 2. Observe cart badge and button text.
- **Expected result:** Badge shows `1`; Backpack button changes to `Remove`; `localStorage['cart-contents']` contains id `4`.
- **Test data:** Backpack id `4`, `$29.99`.

### TC-16 — Add multiple products to cart
- **Scenario:** SC-07
- **Priority:** P0
- **Title:** Adding Backpack and Bike Light shows two cart items
- **Preconditions:** Logged in as `standard_user`; empty cart; on `/inventory.html`.
- **Steps:** 1. Add Backpack. 2. Add Bike Light. 3. Open cart.
- **Expected result:** Badge shows `2`; cart page lists both products with quantity `1` and correct prices; both product buttons on inventory show `Remove`.
- **Test data:** Backpack (`$29.99`), Bike Light (`$9.99`).

### TC-17 — Remove one product from cart
- **Scenario:** SC-07
- **Priority:** P1
- **Title:** Removing Backpack leaves only Bike Light
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack and Bike Light.
- **Steps:** 1. Open cart. 2. Click **Remove** for Backpack. 3. Inspect cart and badge.
- **Expected result:** Backpack is removed; Bike Light remains; badge changes from `2` to `1`; `cart-contents` no longer contains id `4`.
- **Test data:** Cart `[4,0]`; remove Backpack.

### TC-18 — Cart line quantity and catalog price consistency
- **Scenario:** SC-08
- **Priority:** P1
- **Title:** Cart lines preserve quantity 1 and catalog prices/descriptions
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack and Bike Light.
- **Steps:** 1. Open cart. 2. Inspect name, description, price, and quantity for each line.
- **Expected result:** Both lines show quantity `1`; names, descriptions, and prices match the catalog baseline; no duplicated or missing items.
- **Test data:** Backpack `$29.99`, Bike Light `$9.99`.

### TC-19 — Cart persists across page reload
- **Scenario:** SC-09
- **Priority:** P1
- **Title:** Reloading inventory preserves cart badge and storage
- **Preconditions:** Logged in as `standard_user`; Backpack added to cart.
- **Steps:** 1. Record badge and storage. 2. Reload `/inventory.html`. 3. Recheck badge, storage, and Backpack button.
- **Expected result:** After reload, badge remains `1`, storage remains `[4]`, and Backpack button remains `Remove`.
- **Test data:** Backpack id `4`.

### TC-20 — Cart persists across navigation
- **Scenario:** SC-09
- **Priority:** P1
- **Title:** Cart state survives opening product detail and returning to inventory
- **Preconditions:** Logged in as `standard_user`; Backpack added to cart; on inventory.
- **Steps:** 1. Open Backpack detail page. 2. Return to inventory. 3. Open cart.
- **Expected result:** Badge remains `1` throughout; cart still contains Backpack.
- **Test data:** Backpack id `4`.

### TC-21 — Reset App State clears storage, badge, and product button
- **Scenario:** SC-09
- **Priority:** P1
- **Title:** Reset App State resets visible and stored cart state
- **Preconditions:** Logged in as `standard_user`; Backpack added to cart.
- **Steps:** 1. Open navigation menu. 2. Click **Reset App State**. 3. Without reloading, inspect badge, storage, and Backpack button.
- **Expected result:** Badge disappears, `cart-contents` is null/empty, and Backpack button changes back to `Add to cart` immediately.
- **Test data:** Backpack id `4`.

### TC-22 — Continue Shopping preserves cart and returns to inventory
- **Scenario:** SC-07
- **Priority:** P1
- **Title:** Continue Shopping navigates back with cart intact
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack.
- **Steps:** 1. Open cart. 2. Click **Continue Shopping**.
- **Expected result:** Returns to `/inventory.html`; badge remains `1`; Backpack button still shows `Remove`.
- **Test data:** Backpack id `4`.

### TC-23 — Empty checkout form validation
- **Scenario:** SC-10
- **Priority:** P0
- **Title:** Submitting empty customer information shows required error
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack; on checkout step 1.
- **Steps:** 1. Leave all fields empty. 2. Click **Continue**.
- **Expected result:** Stays on `/checkout-step-one.html`; error banner shows `Error: First Name is required`; all three inputs have error styling.
- **Test data:** Empty first name, last name, postal code.

### TC-24 — Missing last name validation
- **Scenario:** SC-10
- **Priority:** P1
- **Title:** Last name is required when first name and postal code are present
- **Preconditions:** Logged in as `standard_user`; on checkout step 1.
- **Steps:** 1. Enter first name `QA` and postal code `12345`; leave last name blank. 2. Click **Continue**.
- **Expected result:** Stays on checkout step 1; error banner shows `Error: Last Name is required`.
- **Test data:** First `QA`, Last empty, Zip `12345`.

### TC-25 — Missing postal code validation
- **Scenario:** SC-10
- **Priority:** P1
- **Title:** Postal code is required when first and last names are present
- **Preconditions:** Logged in as `standard_user`; on checkout step 1.
- **Steps:** 1. Enter first name `QA`, last name `Tester`; leave postal code blank. 2. Click **Continue**.
- **Expected result:** Stays on checkout step 1; error banner shows `Error: Postal Code is required`.
- **Test data:** First `QA`, Last `Tester`, Zip empty.

### TC-26 — Whitespace-only customer information boundary
- **Scenario:** SC-10
- **Priority:** P1
- **Title:** Whitespace-only customer values are rejected as blank
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack; on checkout step 1.
- **Steps:** 1. Enter three spaces in first name, last name, and postal code. 2. Click **Continue**.
- **Expected result:** Stays on checkout step 1; validation error is shown (whitespace-only values treated as empty); overview is not reached.
- **Test data:** First `   `, Last `   `, Zip `   `.

### TC-27 — Valid synthetic customer info advances to overview
- **Scenario:** SC-10 / SC-11
- **Priority:** P0
- **Title:** Valid customer details open checkout overview
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack; on checkout step 1.
- **Steps:** 1. Enter `QA` / `Tester` / `12345`. 2. Click **Continue**.
- **Expected result:** Navigates to `/checkout-step-two.html`; heading `Checkout: Overview` is visible; no error banner.
- **Test data:** `QA` / `Tester` / `12345`.

### TC-28 — Checkout overview summary data
- **Scenario:** SC-11
- **Priority:** P0
- **Title:** Overview shows selected items, payment/shipping info, and summary labels
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack and Bike Light; on checkout step 2.
- **Steps:** 1. Inspect line items, payment/shipping blocks, and summary labels.
- **Expected result:** Both products appear with quantity `1` and correct prices; payment shows `SauceCard #31337`; shipping shows `Free Pony Express Delivery!`; Item total, Tax, and Total labels are present.
- **Test data:** Backpack `$29.99`, Bike Light `$9.99`.

### TC-29 — Subtotal, tax, and total calculation for three items
- **Scenario:** SC-11
- **Priority:** P1
- **Title:** Totals are calculated and rounded correctly for three items
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack (`$29.99`), Bike Light (`$9.99`), and Onesie (`$7.99`); on checkout step 2.
- **Steps:** 1. Read item total, tax, and total.
- **Expected result:** Item total `$47.97`; tax `$3.84` (8% rounded to 2 decimals); total `$51.81`.
- **Test data:** Backpack + Bike Light + Onesie; expected subtotal `47.97`, tax `3.84`, total `51.81`.

### TC-30 — Complete order and return home
- **Scenario:** SC-12
- **Priority:** P0
- **Title:** Finish checkout shows confirmation and clears cart
- **Preconditions:** Logged in as `standard_user`; cart contains Backpack and Bike Light; on checkout step 2 with valid customer info already submitted.
- **Steps:** 1. Click **Finish**. 2. Verify confirmation page. 3. Click **Back Home**. 4. Verify cart state.
- **Expected result:** Navigates to `/checkout-complete.html`; `Thank you for your order!` is visible; cart storage is cleared and no badge is shown; Back Home returns to `/inventory.html` with empty cart badge and `Add to cart` buttons.
- **Test data:** Synthetic `QA` / `Tester` / `12345`.

### TC-31 — Empty cart checkout boundary
- **Scenario:** SC-13
- **Priority:** P1
- **Title:** Checkout must not complete an order for an empty cart
- **Preconditions:** Logged in as `standard_user`; cart is empty.
- **Steps:** 1. Open cart. 2. If Checkout is available, click it. 3. Attempt to continue with valid synthetic customer data.
- **Expected result:** Checkout is blocked for an empty cart (no $0 order overview or confirmation).
- **Test data:** Empty cart; `QA` / `Tester` / `12345`.

### TC-32 — problem_user inventory image integrity
- **Scenario:** SC-14
- **Priority:** P1
- **Title:** problem_user inventory displays valid product images
- **Preconditions:** Logged in as `problem_user`; on `/inventory.html`.
- **Steps:** 1. Inspect `src` and load status of all 6 product images.
- **Expected result:** All 6 images use valid, product-specific asset URLs (not the same placeholder/404 asset) and load successfully.
- **Test data:** Catalog baseline above.

### TC-33 — problem_user sorting behavior
- **Scenario:** SC-14
- **Priority:** P1
- **Title:** problem_user sorting changes product order like the standard baseline
- **Preconditions:** Logged in as `problem_user`; on `/inventory.html`.
- **Steps:** 1. For each sort option `az`, `za`, `lohi`, `hilo`, select it and record the visible product order.
- **Expected result:** Each option produces the expected baseline order for that sort mode (at minimum `za` differs from `az`, and price sorts are ordered by price).
- **Test data:** Sort values `az`, `za`, `lohi`, `hilo`.

### TC-34 — Cross-user cart isolation
- **Scenario:** SC-15
- **Priority:** P1
- **Title:** Different user does not inherit previous user's cart after logout/login
- **Preconditions:** Logged in as `standard_user`; Backpack added to cart; cart storage `[4]`.
- **Steps:** 1. Logout. 2. Login as `problem_user`. 3. Inspect badge, storage, and cart page.
- **Expected result:** `problem_user` starts with an empty cart: no badge, no Backpack in cart; previous user's cart is not visible.
- **Test data:** `standard_user` adds Backpack; then `problem_user` logs in.

### TC-35 — error_user checkout completion
- **Scenario:** SC-16
- **Priority:** P1
- **Title:** error_user can complete checkout to confirmation
- **Preconditions:** Logged in as `error_user`; Backpack in cart; on checkout step 1.
- **Steps:** 1. Fill `QA` / `Tester` / `12345`. 2. Click **Continue**. 3. On overview click **Finish**.
- **Expected result:** Valid customer values are retained; Continue reaches `/checkout-step-two.html`; Finish reaches `/checkout-complete.html` showing `Thank you for your order!`.
- **Test data:** `error_user` / `secret_sauce`; `QA` / `Tester` / `12345`; Backpack.

### TC-36 — visual_user pricing consistency
- **Scenario:** SC-14
- **Priority:** P1
- **Title:** visual_user catalog prices match the standard baseline
- **Preconditions:** Logged in as `visual_user`; on `/inventory.html`.
- **Steps:** 1. Read all product names and displayed prices. 2. Compare with the catalog baseline used for `standard_user`.
- **Expected result:** Each product's displayed price matches the baseline price for that product.
- **Test data:** Catalog baseline above.
