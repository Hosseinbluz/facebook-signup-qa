# Automation Results — SauceDemo (Playwright Test)

- **Execution date:** 2026-12-31
- **Runner:** `@playwright/test` 1.66.1 (existing local installation under `E:\opencode\qa-playground\e2e\node_modules`; no packages were installed for this run)
- **Browser:** Google Chrome, headless, Desktop Chrome profile, single worker
- **Command used in this environment:** from `saucedemo-qa/` with `NODE_PATH=E:\opencode\qa-playground\e2e\node_modules`:
  `node E:\opencode\qa-playground\e2e\node_modules\@playwright\test\cli.js test --config playwright.config.js`
- **Final result:** **26 passed, 8 failed, 0 skipped** across **34 test runs** in **175.9 seconds (2.9m)**. The 8 failures map exactly to the 8 failing manual test cases / 9 confirmed defects.

## 1. Suite Layout

| File | Purpose | Test runs |
|---|---|---:|
| `tests/auth.spec.js` | TC-01–TC-07: valid/invalid login, empty fields, locked-out user, logout, protected route | 7 |
| `tests/catalog.spec.js` | TC-08, TC-09/TC-10, TC-11–TC-14, TC-32, TC-33, TC-36: catalog, details, sorting, persona catalog defects | 9 |
| `tests/cart.spec.js` | TC-15/TC-16, TC-17–TC-22, TC-34: cart add/remove/consistency, persistence, reset, cross-user isolation | 8 |
| `tests/checkout.spec.js` | TC-23–TC-31, TC-35: validation, whitespace boundary, overview, totals, confirmation, empty cart, error_user checkout | 10 |
| `tests/helpers/saucedemo.js` | Page helpers using `data-test` locators and explicit Playwright assertions; no arbitrary sleeps or hard-coded URLs in tests | — |
| `test-data/saucedemo.data.js` | Synthetic customer data, catalog baseline, sorting expectations, error strings, checkout totals | — |

**Coverage:** all 36 manual test cases are represented in 34 test runs (TC-09/10 and TC-15/16 are combined into one run each; TC-28/29 and TC-23–25 are parameterized). Each test gets a fresh browser context and does not depend on another test's state.

## 2. Automation Configuration

`playwright.config.js`:
- `baseURL`: `https://www.saucedemo.com`
- `channel: 'chrome'`, Desktop Chrome device profile
- `workers: 1`, `fullyParallel: false` (low-volume demo execution; tests remain independent)
- `trace: 'retain-on-failure'`
- `screenshot: 'only-on-failure'`
- `video: 'retain-on-failure'`
- Reporters: list, HTML (`playwright-report/index.html`), JSON (`test-results/results.json`)
- Test timeout: 30 s; assertion timeout: 5 s
- No arbitrary sleeps in tests: waits use Playwright auto-waiting, `expect`/`expect.poll`, and state/visibility assertions.

Run locally after installing dev dependencies:
```bash
cd saucedemo-qa
npm install
npx playwright install chrome
npm test
npx playwright show-report
```

## 3. Final Automated Results (34 runs)

| Result | Count |
|---|---:|
| Passed | 26 |
| Failed | 8 |
| Skipped | 0 |
| Flaky | 0 |
| Duration | 175.9 s |

### Failed tests (all expected, match confirmed defects)

| Automated test | Manual case | Defect | Verified failure |
|---|---|---|---|
| `TC-21 Reset App State restores Add to cart button immediately` | TC-21 | DEF-01 | Product button still reads `Remove` after Reset App State; expected `Add to cart`. |
| `TC-26 whitespace-only customer information is rejected` | TC-26 | DEF-02 | URL advanced to `/checkout-step-two.html`; expected to remain on step 1 with validation error. |
| `TC-31 empty cart cannot proceed to checkout` | TC-31 | DEF-03 | Checkout button is enabled for an empty cart; expected disabled/blocked. |
| `TC-32 problem_user product images are valid and product-specific` | TC-32 | DEF-04 | All 6 products use `/assets/sl-404-Cq1a9k9X.jpg`; expected product-specific images with no 404 placeholder. |
| `TC-33 problem_user sorting reorders products` | TC-33 | DEF-05 | Name Z-A returned A-Z order; price sorts also unchanged. |
| `TC-34 cart is isolated between different users` | TC-34 | DEF-06 | `problem_user` sees cart badge `1` inherited from `standard_user`; expected 0. |
| `TC-35 error_user checkout information, Last Name retention, and Finish` | TC-35 | DEF-07, DEF-08 | Last Name input value is `""` after typing `Tester`; Finish click leaves page on `/checkout-step-two.html`. Two assertion errors recorded in one test. |
| `TC-36 visual_user prices match baseline catalog` | TC-36 | DEF-09 | All 6 displayed prices differed from standard baseline (this run: Backpack `$60.33`, Bike Light `$11.89`, Bolt T-Shirt `$96.83`, Fleece Jacket `$46.58`, Onesie `$42.04`, Test T-Shirt `$92.51`). |

### Consistency with manual execution

- Manual execution: 36 executed, 28 PASS, 8 FAIL; failing cases = TC-21, TC-26, TC-31, TC-32, TC-33, TC-34, TC-35, TC-36.
- Automation: 34 runs, 26 pass, 8 fail; failing manual cases map 1:1 to the 8 failing automated runs.
- Automated pass runs cover the 28 manually passing cases (two combined runs cover TC-09/10 and TC-15/16, so 26 pass runs = 28 manual PASS cases).
- No test was "fixed" to make a product defect pass; failing assertions include defect IDs in their messages.

## 4. Test-Script Corrections (Transparency)

- **TC-10 (MCP execution):** initial selector matched inventory cards during transition; corrected to wait for detail-page specific elements; final PASS.
- **TC-08 (first automation run):** failed because the test read `naturalWidth` before all product images finished loading. Added `waitForInventoryImages()` using `expect.poll` on `img.complete`; final run PASS. This was a test-script timing defect, not an application defect.
- After adding the image-load wait, the full suite was rerun and produced the final 26 passed / 8 failed result above.

## 5. Automation Evidence

Committed evidence (under `saucedemo-qa/docs/evidence/automation/`):
- `playwright-results.json` — full machine-readable result of the final run
- `automation-console.log` — console output of the final run
- `screenshots/TC-21-failure.png`
- `screenshots/TC-26-failure.png`
- `screenshots/TC-31-failure.png`
- `screenshots/TC-32-failure.png`
- `screenshots/TC-33-failure.png`
- `screenshots/TC-34-failure.png`
- `screenshots/TC-35-failure.png`
- `screenshots/TC-36-failure.png`

Local generated artifacts (ignored by `saucedemo-qa/.gitignore`, present on the execution machine):
- `saucedemo-qa/test-results/artifacts/<test>/trace.zip`
- `saucedemo-qa/test-results/artifacts/<test>/video.webm`
- `saucedemo-qa/test-results/artifacts/<test>/test-failed-1.png`
- `saucedemo-qa/test-results/artifacts/<test>/error-context.md`
- `saucedemo-qa/playwright-report/index.html`

View a trace with:
```bash
npx playwright show-trace test-results/artifacts/<test>/trace.zip
```

## 6. Notes and Limitations

- The automation intentionally runs against the live public demo site; each run resets only the isolated browser context, not the production demo service.
- Because `visual_user` prices vary between sessions, the exact price values shown in the failure output change, but the test always compares against the standard baseline stored in `test-data/saucedemo.data.js`.
- Automation uses observed `data-test` attributes as primary locators. Where a defect changes an attribute (for example, `remove-sauce-labs-backpack` remaining after reset), the assertion deliberately fails with a clear message.
- The automation suite does not cover performance_glitch_user timing, PDF download, keyboard/accessibility, or cross-browser projects; these are documented as coverage gaps.
