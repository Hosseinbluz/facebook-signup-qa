# Application Analysis — SauceDemo (Swag Labs)

- **Target:** https://www.saucedemo.com/
- **Analysis date:** 2026-12-31
- **Method:** Read-only exploratory browser inspection using the connected Playwright MCP server (Chrome). No accounts outside the demo application were created. No real personal data was used.
- **Related project:** Advanced E-Commerce End-to-End QA Challenge (§282)
- **Local folder:** `saucedemo-qa/` inside the existing `facebook-signup-qa` repository; existing Facebook QA work is not modified.

## 1. Application Overview

SauceDemo is a client-side demo e-commerce application titled **Swag Labs**. It presents a login screen, a product inventory (6 products), product detail pages, a shopping cart, a three-step checkout flow (customer information -> order overview -> confirmation), and a slide-out navigation menu.

The application is a React-style single-page app; navigation updates the URL while state (authentication session and cart) is stored in browser cookies and `localStorage`.

### Observed page routes

| Page / workflow | URL |
|---|---|
| Login | `https://www.saucedemo.com/` |
| Inventory / catalog | `https://www.saucedemo.com/inventory.html` |
| Product detail | `https://www.saucedemo.com/inventory-item.html?id=<n>` |
| Shopping cart | `https://www.saucedemo.com/cart.html` |
| Checkout — customer information | `https://www.saucedemo.com/checkout-step-one.html` |
| Checkout — overview | `https://www.saucedemo.com/checkout-step-two.html` |
| Checkout — confirmation | `https://www.saucedemo.com/checkout-complete.html` |

### Slide-out navigation menu

Opening the menu (`#react-burger-menu-btn`) exposes:

- **All Items** (`#inventory_sidebar_link`) — returns to inventory.
- **Dynamic Catalog** (`#dynamic_catalog_sidebar_link`) — observed in the menu.
- **About** (`#about_sidebar_link`) — external link to `https://saucelabs.com/`.
- **Logout** (`#logout_sidebar_link`) — clears the authenticated session and returns to the login screen.
- **Reset App State** (`#reset_sidebar_link`) — clears the cart storage and resets cart state.

## 2. Login and Authentication Behavior

### Login form

| Element | Locator | Notes |
|---|---|---|
| Username input | `[data-test="username"]` (`#user-name`) | Placeholder `Username` |
| Password input | `[data-test="password"]` (`#password`) | `type="password"` |
| Login button | `[data-test="login-button"]` (`#login-button`) | Submit control |
| Error banner | `[data-test="error"]` | Displays validation/authentication errors |
| Error dismiss button | `[data-test="error-button"]` | Dismisses the error banner |

### Accepted demo users shown on the login page

The page itself displays these demo credentials:

- `standard_user`
- `locked_out_user`
- `problem_user`
- `performance_glitch_user`
- `error_user`
- `visual_user`
- Password for all users: `secret_sauce`

### Observed login behavior

- Empty submit -> `Epic sadface: Username is required`.
- Username present, password empty -> `Epic sadface: Password is required`.
- Empty username with password present -> `Epic sadface: Username is required`.
- Unknown username or incorrect password -> `Epic sadface: Username and password do not match any user in this service`.
- `locked_out_user` with the demo password -> `Epic sadface: Sorry, this user has been locked out.` (stays on the login page).
- `standard_user` with the demo password -> redirects to `/inventory.html`.
- Direct navigation to a protected route while unauthenticated (for example `/inventory.html`) redirects to the login page and shows: `Epic sadface: You can only access '/inventory.html' when you are logged in.`
- Logout from the menu returns to the login screen; the protected inventory URL cannot be opened while logged out.

### Observed demo-user differences (exploratory; formally verified in Phase 3)

SauceDemo exposes deliberately different behaviors for different demo personas. Exploratory inspection observed:

- `problem_user`: inventory images appear to resolve to the same `/assets/sl-404-*.jpg` placeholder; changing sort options did not change the visible product order.
- `visual_user`: inventory product prices did not match the standard catalog prices; one product image also appeared to use the placeholder path.
- `error_user`: the checkout **Finish** action did not advance to the confirmation page during exploration.
- `performance_glitch_user`: exists in the demo account list; its timing behavior was not formally measured in this run.

These persona differences are treated as cross-user behavior tests rather than assumed to be production requirements.

## 3. Product Catalog / Inventory

- Default inventory order is **Name (A to Z)**.
- 6 products are present with name, short description, price, image, and an Add/Remove button.

### Product catalog (standard_user baseline)

| Product | Price | Product ID (`inventory-item.html?id=`) |
|---|---:|---|
| Sauce Labs Backpack | $29.99 | 4 |
| Sauce Labs Bike Light | $9.99 | 0 |
| Sauce Labs Bolt T-Shirt | $15.99 | 1 |
| Sauce Labs Fleece Jacket | $49.99 | 5 |
| Sauce Labs Onesie | $7.99 | 2 |
| Test.allTheThings() T-Shirt (Red) | $15.99 | 3 |

### Sorting controls

The sort dropdown is `[data-test="product-sort-container"]` with four options observed:

- `az` — Name (A to Z)
- `za` — Name (Z to A)
- `lohi` — Price (low to high)
- `hilo` — Price (high to low)

For `standard_user`, changing the option updated the visible product order accordingly. Equal-priced items ($15.99 Bolt T-Shirt and Test.allTheThings() T-Shirt) appeared in their existing relative order.

### Catalog data-test locators

- Product card container: `[data-test="inventory-item"]`
- Product name: `[data-test="inventory-item-name"]`
- Product description: `[data-test="inventory-item-desc"]`
- Product price: `[data-test="inventory-item-price"]`
- Add/Remove button: `data-test` values such as `add-to-cart-sauce-labs-backpack`, `remove-sauce-labs-backpack`

## 4. Product Details

- Clicking a product name/title opens `/inventory-item.html?id=<n>`.
- Product detail page shows the product name (`[data-test="inventory-item-name"]`), long description, price (`[data-test="inventory-item-price"]`), product image, **Add to cart** (`[data-test="add-to-cart"]`) or Remove button, and **Back to products** (`[data-test="back-to-products"]`).
- For Backpack (`id=4`), observed values matched inventory: name `Sauce Labs Backpack`, price `$29.99`, image `/assets/sauce-backpack-1200x1500-CjRW-Djj.jpg`.
- Direct detail pages were checked for name/price consistency across all products during test execution.

## 5. Shopping Cart

- Cart icon/link: `[data-test="shopping-cart-link"]`, displays a badge `[data-test="shopping-cart-badge"]` with item count.
- Adding a product on inventory changes its button text from **Add to cart** to **Remove** and increments the badge.
- Cart persists in `localStorage` under `cart-contents`; observed values were JSON arrays of numeric product IDs (for example `[4]` for Backpack, `[4,0]` for Backpack + Bike Light).
- Cart page route `/cart.html`:
  - Header `Your Cart`.
  - Each line item `.cart_item` shows quantity (`[data-test="item-quantity"]`, observed `1`), product name, description, price, and a **Remove** button.
  - Actions: **Continue Shopping** (`[data-test="continue-shopping"]`), **Checkout** (`[data-test="checkout"]`).
- Cart page does not display a subtotal/tax/total; calculations appear on the checkout overview page.
- Removing an item updates the cart list and badge.
- Reloading the page preserved cart state.
- **Reset App State** behavior observed in exploration:
  - `cart-contents` becomes `null` and the badge disappears.
  - The product card button remained **Remove** after reset until a page reload, when it changed back to **Add to cart**. This is formally tested as a potential UI-state consistency defect.

## 6. Checkout Workflow

### Step 1 — Checkout: Your Information (`/checkout-step-one.html`)

| Field | Locator | Placeholder |
|---|---|---|
| First name | `[data-test="firstName"]` | `First Name` |
| Last name | `[data-test="lastName"]` | `Last Name` |
| Zip/Postal code | `[data-test="postalCode"]` | `Zip/Postal Code` |
| Continue | `[data-test="continue"]` | submit |
| Cancel | `[data-test="cancel"]` | secondary action |

Validation observed for standard_user:

- Empty submit -> `Error: First Name is required`; stays on step 1; all three inputs receive the `error` class.
- When first name is filled but last name is empty, the next validation error should be checked formally (expected `Last Name is required`).
- When first/last are filled but postal code is empty, expected `Postal Code is required` (formally checked).
- Exploration showed that whitespace-only values advanced to the overview page; this is tested as a boundary/validation case.
- Exploration showed that an empty cart could still open checkout step 1 and produce a `$0.00` overview/order confirmation; this is tested as a boundary case.

### Step 2 — Checkout: Overview (`/checkout-step-two.html`)

Observed for Backpack + Bike Light (standard_user):

- Items: Sauce Labs Backpack `$29.99` + Sauce Labs Bike Light `$9.99`.
- Payment information: `SauceCard #31337`.
- Shipping information: `Free Pony Express Delivery!`.
- Summary labels: `Item total: $39.98`, `Tax: $3.20`, `Total: $43.18`.
- Calculations are consistent with an 8% tax rounded to two decimals: `39.98 * 0.08 = 3.1984` -> `$3.20`; `39.98 + 3.20 = $43.18`.
- Actions: **Cancel** (`[data-test="cancel"]`), **Finish** (`[data-test="finish"]`).

### Step 3 — Checkout: Complete (`/checkout-complete.html`)

Observed after Finish for standard_user:

- Heading: `Checkout: Complete!`.
- Confirmation header: `Thank you for your order!`.
- Confirmation text: `Your order has been dispatched, and will arrive just as fast as the pony can get there!`.
- Actions: **Back Home** (`[data-test="back-to-products"]`) and **Generate PDF order** (`[data-test="generate-pdf-order"]`).
- Cart storage was cleared (`cart-contents` null), no cart badge was shown, and Back Home returned to inventory with all products showing **Add to cart**.

## 7. Session and State Behavior

- Authentication session is cookie-based; cart state is stored in `localStorage` key `cart-contents`.
- Logout clears the authenticated session and prevents direct access to protected routes, but exploratory observation showed `cart-contents` was retained in `localStorage` after logout and restored after logging in again.
- A cross-user test is required to establish whether another demo user signing in on the same browser inherits the previous user's cart. Exploration indicated that `problem_user` could see a cart item added by `standard_user`; this is formally tested as a potential cross-user data isolation defect.
- Page reload while authenticated preserves session and cart.

## 8. User Journeys

1. **Login journey:** open `/` -> enter demo credentials -> inventory page.
2. **Catalog browsing journey:** inventory -> sort -> open product detail -> back to inventory.
3. **Purchase journey:** inventory -> add one/more products -> cart -> checkout step 1 -> overview -> finish -> confirmation -> back home.
4. **Cart management journey:** inventory/detail -> add -> cart -> remove -> continue shopping.
5. **Error/recovery journey:** invalid login/locked user -> error banner -> corrected input/login.

## 9. Risks and Test Focus

- Authentication error handling and locked-out user handling.
- Session protection after logout.
- Cart state consistency across navigation, reload, reset, and logout/login.
- Cross-user isolation of cart and catalog presentation.
- Sorting correctness for all four sort modes.
- Checkout validation boundaries (empty, missing fields, whitespace-only).
- Price/tax/total calculation accuracy and rounding.
- Order completion, confirmation, and post-order cart cleanup.
- Empty-cart checkout boundary.

## 10. Evidence References

Exploration evidence collected before formal execution is stored under `saucedemo-qa/docs/evidence/`:

- `screenshots/01-login-page.png`
- `screenshots/02-inventory-standard-user.png`
- `screenshots/03-product-detail-backpack.png`
- `screenshots/04-cart-two-items.png`
- `screenshots/05-checkout-empty-validation.png`
- `screenshots/06-checkout-overview.png`
- `screenshots/07-order-confirmation.png`
- `screenshots/08-problem-user-inventory.png`
- `screenshots/09-problem-user-cross-user-cart.png`
- `screenshots/10-locked-out-user-error.png`
- `screenshots/12-visual-user-inventory.png`
- `screenshots/13-reset-app-state-stale-button.png`
- `snapshots/01-login-page.md`
- `snapshots/02-inventory-standard-user.md`
