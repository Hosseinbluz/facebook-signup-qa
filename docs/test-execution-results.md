# Test Execution Results — Facebook Sign-Up Page

- **AUT:** https://www.facebook.com/r.php
- **Execution date:** 2026-12-31 (local time, Windows 10)
- **Execution method:** Playwright MCP, Google Chrome (headless, isolated), viewport 1280×720 desktop / 390×844 mobile
- **Test data:** Synthetic only — empty form, `not-an-email`, dummy password `Qa!Passw0rd#2026`, Month `January`
- **Safety:** No account was created; no valid registration was submitted; no CAPTCHA/OTP bypass, no direct Facebook API calls, no brute force, no repeated submissions. Empty-form and invalid-contact Submit checks used one click each on a form that could not create an account (required data missing).

## 1. Execution Summary

| Metric | Result |
|---|---|
| Total designed test cases | 15 |
| Executed | 14 |
| PASS | 14 |
| FAIL | 0 |
| BLOCKED | 1 (TC-15 — safety boundary) |
| NOT RUN | 0 |
| Confirmed application defects in executed scope | 0 |
| CAPTCHA/OTP encountered during executed tests | No |
| Evidence files | 7 screenshots + 1 snapshot |

| TC ID | Title | Result | Actual observation (abridged) |
|---|---|---|---|
| TC-01 | Initial page load and core content | **PASS** | URL `https://www.facebook.com/r.php`; title `Sign Up for Facebook`; `h1` “Get started on Facebook with a Meta Account”; buttons include `Submit` and `I already have an account`; 0 iframes / 0 CAPTCHA markers. |
| TC-02 | Required text/password fields, labels, and attributes | **PASS** | 4 inputs found: First name, Last name, Mobile number or email (type `text`); Password (type `password`). All have `aria-required="true"`, `aria-invalid="false"`, empty initial values. Native `required` attribute is not set; required state is conveyed via ARIA. |
| TC-03 | Birthday and Gender comboboxes present with required state | **PASS** | 4 comboboxes: Select Month / Select Day / Select Year / Gender; all `aria-required="true"`, `aria-expanded="false"`, `aria-haspopup="listbox"`; placeholders Month / Day / Year / Select your gender; each controls an existing listbox. |
| TC-04 | Month dropdown option set | **PASS** | 12 options in order: January → December; none initially selected. |
| TC-05 | Day dropdown option set | **PASS** | 31 options: 1 → 31 ascending; none initially selected. |
| TC-06 | Year dropdown option range | **PASS** | 151 options, first `2026`, last `1876`, descending. |
| TC-07 | Gender dropdown option set | **PASS** | 3 options: Female, Male, Custom; none initially selected. |
| TC-08 | Month combobox opens and selection updates control | **PASS** | Before: expanded `false`, text `Month`. Click: expanded `true`, listbox visible, 12 options. After choosing January: expanded `false`, listbox hidden, option January `aria-selected="true"`, `aria-activedescendant` set, combobox innerText `Month January`. |
| TC-09 | Password input masks entered characters | **PASS** | Field remained `type="password"`, accessible name `Password`, value length 16 for dummy input, URL unchanged. Screenshot shows masked field. |
| TC-10 | Empty-form Submit is blocked with validation feedback | **PASS** | After one Submit click: stayed on `/r.php`; all 8 controls had `aria-invalid="true"`. Visible feedback included “What's your first name”, “What's your last name”, “Select your birthday”, “Please choose a gender”, “Please enter a valid mobile number or email address”, and password error “Input Password is invalid.” No iframe/CAPTCHA marker appeared. |
| TC-11 | Obviously invalid contact value is rejected | **PASS** | Filled `not-an-email`, one Submit click: stayed on `/r.php`; contact `aria-invalid="true"`; feedback “Please enter a valid mobile number or email address.” / “Input Mobile number or email is invalid.” No iframe/CAPTCHA marker. |
| TC-12 | Informational and legal links are present with expected hrefs | **PASS** | All 5 content links visible with resolved targets on `https://www.facebook.com`: contact-info help `/help/297947214257999/?helpref=uf_share`, Learn more `/help/637205020878504`, Terms `/terms.php`, Privacy Policy `/policy.php`, Cookies Policy `/help/cookies`. |
| TC-13 | Keyboard Tab navigation reaches form controls and Submit | **PASS** | Submit reached on Tab #18. Order: Back → First name → Last name → birthday info → Month → Day → Year → gender info → Gender → Mobile number or email → contact-info link → Password → Learn more → Terms → Privacy Policy → Cookies Policy → footer Privacy Policy → Submit. All primary fields reached; no keyboard trap observed. |
| TC-14 | Mobile layout at 390×844 has no horizontal overflow | **PASS** | `innerWidth=390`, `scrollWidth=390`, `bodyScrollWidth=390`; all controls within horizontal bounds (e.g., First/Last name 119×38, Month 147×60, Year/Gender 310×60, Submit 310×44). Full-page mobile screenshot saved. |
| TC-15 | Full valid registration / CAPTCHA boundary | **BLOCKED** | Not executed by design: submitting a complete valid form could create a real account and/or trigger CAPTCHA/OTP; project safety policy prohibits real registration and anti-abuse bypass. |

## 2. Defects

**No application defects were confirmed in the executed test scope.** No FAIL result was produced. Therefore no separate bug ID/report was raised.

Non-defect observations for future test design:

- Required state is exposed through `aria-required="true"` while native `required` attributes are absent; future automation should assert ARIA state rather than HTML `required`.
- The contact field exposes `autocomplete="email"` but `inputmode="text"`; this is an observation about mobile keyboard hints, not a confirmed defect in this scope.
- After selecting Month `January`, combobox `innerText` is `Month January` (retains placeholder text) while the selected option is correctly marked `aria-selected="true"` and the listbox is collapsed; future selectors should use ARIA state rather than exact innerText.
- Password policy was not fully tested; the empty-submit feedback mentioned “at least six numbers, letters and punctuation marks”. Server-side acceptance remains unknown because valid submission is outside the safe boundary.

## 3. Evidence Index

| Evidence | Path |
|---|---|
| Initial desktop full-page screenshot (1280×720) | `docs/evidence/screenshots/01-signup-initial-desktop-1280x720.png` |
| Initial mobile full-page screenshot (390×844) | `docs/evidence/screenshots/02-signup-initial-mobile-390x844.png` |
| TC-08 Month selected (January) — viewport screenshot | `docs/evidence/screenshots/03-tc08-month-selected.png` |
| TC-09 Password masked — full-page screenshot | `docs/evidence/screenshots/04-tc09-password-masked.png` |
| TC-10 Empty Submit validation — full-page screenshot | `docs/evidence/screenshots/05-tc10-empty-submit-validation.png` |
| TC-11 Invalid contact validation — full-page screenshot | `docs/evidence/screenshots/06-tc11-invalid-contact.png` |
| TC-14 Mobile 390×844 layout — full-page screenshot | `docs/evidence/screenshots/07-tc14-mobile-390x844.png` |
| Initial accessibility/DOM snapshot | `docs/evidence/snapshots/01-signup-initial-snapshot.md` |

Raw console/network logs from Playwright MCP (`.playwright-mcp/`) were not committed to the repository.

## 4. Final Disposition

- Safe, evidence-based scope: **14/14 executed cases PASS**.
- Protected submission/CAPTCHA boundary: **1 case BLOCKED by policy**, not a product failure.
- No real account, no real personal information, and no anti-abuse bypass were used.
