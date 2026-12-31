# facebook-signup-qa

Evidence-based QA portfolio project for the Facebook Sign-Up page (Meta Account).

- **Application Under Test:** https://www.facebook.com/r.php
- **Repository:** https://github.com/Hosseinbluz/facebook-signup-qa
- **Google Sheet:** [Facebook Sign-Up QA Results](https://docs.google.com/spreadsheets/d/1HlzVxTULJhskZiZ3kCT5daN4tLKM5mHT4fuDag1q4ss)
- **Execution date:** 2026-12-31
- **Tooling:** Google Chrome via Playwright MCP (headless, isolated); Playwright MCP / GitHub MCP / Google Sheets MCP connected in OpenCode

## Results Snapshot

| Metric | Result |
|---|---:|
| Scenarios designed | 12 |
| Test cases designed | 15 |
| Test cases executed | 14 |
| PASS | 14 |
| FAIL | 0 |
| BLOCKED | 1 (full valid registration / CAPTCHA safety boundary) |
| Confirmed application defects in executed scope | 0 |
| Evidence files | 7 screenshots + 1 accessibility snapshot |

## Deliverables

| Deliverable | Location |
|---|---|
| Application analysis | [`docs/application-analysis.md`](docs/application-analysis.md) |
| Test scenarios | [`docs/test-scenarios.md`](docs/test-scenarios.md) |
| Detailed test cases | [`docs/test-cases.md`](docs/test-cases.md) |
| Execution results and defect disposition | [`docs/test-execution-results.md`](docs/test-execution-results.md) |
| Screenshots and DOM snapshot | [`docs/evidence/`](docs/evidence/) |
| Environment audit / skill usage / progress log | [`docs/environment-audit.md`](docs/environment-audit.md), [`docs/skill-usage.md`](docs/skill-usage.md), [`docs/project-progress.md`](docs/project-progress.md) |
| Google Sheets report | Tabs `Facebook_SignUp_Scenarios`, `Facebook_SignUp_TestCases`, `Facebook_SignUp_Results`, `Facebook_SignUp_Summary` in the existing spreadsheet |

## Executed Scope

Executed safely with synthetic data only:
- Initial page/content and form structure inspection.
- Required-control ARIA state, labels, and placeholder checks.
- Birthday dropdown option sets and boundaries (Month 12, Day 31, Year 151: 2026–1876).
- Gender options (Female, Male, Custom).
- Month dropdown open/select behavior.
- Password masking with a dummy value.
- Empty-form Submit validation (one click; no account possible).
- Invalid contact value (`not-an-email`) rejection (one click; no account possible).
- Informational/legal links inspection.
- Keyboard Tab navigation to form controls and Submit.
- Mobile viewport 390×844 horizontal-overflow and control-bounds check.

## Safety Boundary

- No real Facebook account was created.
- No valid complete registration was submitted.
- CAPTCHA/OTP/anti-abuse controls were not bypassed, solved, disabled, or automated around.
- No direct calls to internal Facebook APIs were made.
- No real personal data was used.

**TC-15 (full valid registration / CAPTCHA boundary) is intentionally recorded as `BLOCKED` by project safety policy.**

## Evidence

Screenshots and the accessibility snapshot are under [`docs/evidence/`](docs/evidence/). Raw Playwright console logs (`.playwright-mcp/`) are intentionally not committed.

---

# SauceDemo QA Challenge (`saucedemo-qa/`)

Advanced e-commerce QA portfolio project for the authorized SauceDemo demo environment: **https://www.saucedemo.com/**

- **Execution date:** 2026-12-31
- **Tooling:** Google Chrome via Playwright MCP (manual/scripted browser exploration and execution) + repeatable `@playwright/test` 1.66.1 suite
- **Scope:** 16 scenarios, 36 test cases, 36 executed (28 PASS, 8 FAIL, 0 BLOCKED, 0 NOT RUN), 9 confirmed defects
- **Automation:** 34 automated test runs covering all 36 test cases: 26 passed, 8 failed (matching the 8 failing manual cases and 9 confirmed defects)

## SauceDemo Deliverables

| Deliverable | Location |
|---|---|
| Application analysis | [`saucedemo-qa/docs/application-analysis.md`](saucedemo-qa/docs/application-analysis.md) |
| Test strategy and scenarios | [`saucedemo-qa/docs/test-scenarios.md`](saucedemo-qa/docs/test-scenarios.md) |
| Detailed test cases | [`saucedemo-qa/docs/test-cases.md`](saucedemo-qa/docs/test-cases.md) |
| Execution results | [`saucedemo-qa/docs/test-execution-results.md`](saucedemo-qa/docs/test-execution-results.md) |
| Defect reports | [`saucedemo-qa/docs/defect-reports.md`](saucedemo-qa/docs/defect-reports.md) |
| Automation results and notes | [`saucedemo-qa/docs/automation-results.md`](saucedemo-qa/docs/automation-results.md) |
| Manual evidence (screenshots, snapshots, MCP log) | [`saucedemo-qa/docs/evidence/`](saucedemo-qa/docs/evidence/) |
| Automation evidence (JSON, console log, failure screenshots) | [`saucedemo-qa/docs/evidence/automation/`](saucedemo-qa/docs/evidence/automation/) |
| Playwright suite | [`saucedemo-qa/tests/`](saucedemo-qa/tests/) |
| Test data | [`saucedemo-qa/test-data/saucedemo.data.js`](saucedemo-qa/test-data/saucedemo.data.js) |

## SauceDemo Confirmed Defects

| ID | Severity | Test | Summary |
|---|---|---|---|
| DEF-01 | Low | TC-21 | Reset App State leaves product button as `Remove` until reload |
| DEF-02 | Medium | TC-26 | Whitespace-only customer information accepted at checkout |
| DEF-03 | Medium | TC-31 | Empty cart allowed through checkout to `$0.00` order confirmation |
| DEF-04 | Medium | TC-32 | `problem_user` shows identical 404 placeholder image for all 6 products |
| DEF-05 | Medium | TC-33 | `problem_user` sorting does not change product order |
| DEF-06 | High | TC-34 | Cart from `standard_user` is inherited by `problem_user` after logout/login |
| DEF-07 | High | TC-35 | `error_user` Last Name field does not retain typed input |
| DEF-08 | High | TC-35 | `error_user` Finish button does not advance to order confirmation |
| DEF-09 | Medium | TC-36 | `visual_user` displayed prices do not match the catalog baseline |

SauceDemo is an authorized demo target with seeded persona faults; findings are recorded as confirmed deviations from the `standard_user` baseline, not as production vulnerability disclosures. All test data is synthetic/demo data only.
