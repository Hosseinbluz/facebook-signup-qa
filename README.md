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
