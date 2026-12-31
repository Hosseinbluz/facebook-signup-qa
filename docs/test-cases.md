# Detailed Test Cases — Facebook Sign-Up Page

- **AUT:** https://www.facebook.com/r.php
- **Derived from:** `docs/application-analysis.md` and `docs/test-scenarios.md`
- **Execution method:** Playwright MCP with Google Chrome (headless, isolated)
- **Test data policy:** Synthetic values only. No real account registration. No CAPTCHA/OTP bypass.
- **Status vocabulary:** `PASS`, `FAIL`, `BLOCKED`, `NOT RUN`, `NOT APPLICABLE`

> Execution results are recorded in `docs/test-execution-results.md`. This file contains the designed test cases and their expected outcomes.

## Test Case Summary

| TC ID | Title | Scenario | Priority | Type | Safety |
|---|---|---|---|---|---|
| TC-01 | Initial page load and core content | SC-01 | P0 | Smoke / Functional | Safe (no data entry) |
| TC-02 | Required text/password fields, labels, and attributes | SC-02 | P0 | Functional / Accessibility | Safe (inspection only) |
| TC-03 | Birthday and Gender comboboxes present with required state | SC-02 | P0 | Functional / Accessibility | Safe (inspection only) |
| TC-04 | Month dropdown option set | SC-03 | P1 | Functional / Boundary | Safe (inspection only) |
| TC-05 | Day dropdown option set | SC-03 | P1 | Functional / Boundary | Safe (inspection only) |
| TC-06 | Year dropdown option range | SC-03 | P1 | Functional / Boundary | Safe (inspection only) |
| TC-07 | Gender dropdown option set | SC-04 | P1 | Functional | Safe (inspection only) |
| TC-08 | Month combobox opens and selection updates control | SC-05 | P1 | Functional / Interaction | Safe (no submit) |
| TC-09 | Password input masks entered characters | SC-06 | P1 | Functional / Security UI | Safe (synthetic dummy password; no submit) |
| TC-10 | Empty-form Submit is blocked with validation feedback | SC-07 | P0 | Negative / Validation | Safe (empty form only; no account possible) |
| TC-11 | Obviously invalid contact value is rejected | SC-08 | P1 | Negative / Validation | Safe (invalid contact only; no account possible) |
| TC-12 | Informational and legal links are present with expected hrefs | SC-09 | P2 | Functional / Content | Safe (inspection only) |
| TC-13 | Keyboard Tab navigation reaches form controls and Submit | SC-10 | P1 | Accessibility / Keyboard | Safe (Tab only) |
| TC-14 | Mobile layout at 390×844 has no horizontal overflow | SC-11 | P1 | Responsive / UI | Safe (viewport resize) |
| TC-15 | Full valid registration / CAPTCHA boundary | SC-12 | — | Out-of-scope boundary | BLOCKED by safety policy; not executed |

---

## TC-01 — Initial page load and core content

- **Scenario:** SC-01
- **Requirements:** REQ-01, REQ-10
- **Priority:** P0
- **Preconditions:** Clean browser context; Playwright MCP connected.
- **Test data:** None.

**Steps:**
1. Navigate to `https://www.facebook.com/r.php`.
2. Wait for the page to reach `document.readyState === "complete"`.
3. Read page URL, title, main heading, form control presence, and any CAPTCHA/login-wall markers.

**Expected result:**
- URL is `https://www.facebook.com/r.php`; title is `Sign Up for Facebook`.
- Heading `Get started on Facebook with a Meta Account` is visible.
- Sign-up form fields are rendered and `Submit` + `I already have an account` controls are present.
- No CAPTCHA iframe/marker or login wall is present on initial load.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-02 — Required text/password fields, labels, and attributes

- **Scenario:** SC-02
- **Requirements:** REQ-02
- **Priority:** P0
- **Preconditions:** Sign-up page loaded at 1280×720.
- **Test data:** None (inspection only).

**Steps:**
1. Inspect all visible text/password inputs in the sign-up form.
2. Record each field's accessible name, type, required/ARIA state, and relevant attributes.

**Expected result:**
- Four inputs exist: First name, Last name, Mobile number or email, Password.
- Each has an accessible name matching its visible label/aria-label.
- Each is marked required (`required` or `aria-required="true"`).
- Password has `type="password"`; initial values are empty; `aria-invalid` is `false`.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-03 — Birthday and Gender comboboxes present with required state

- **Scenario:** SC-02
- **Requirements:** REQ-02, REQ-03, REQ-04
- **Priority:** P0
- **Preconditions:** Sign-up page loaded.
- **Test data:** None (inspection only).

**Steps:**
1. Inspect all `role="combobox"` elements in the form.
2. Record accessible name, required state, placeholder text, and expanded state.

**Expected result:**
- Four comboboxes exist: Select Month, Select Day, Select Year, Gender.
- All have `aria-required="true"` and `aria-expanded="false"` initially.
- Placeholders are Month, Day, Year, and Select your gender respectively.
- Each combobox declares `aria-haspopup="listbox"` and controls a listbox.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-04 — Month dropdown option set

- **Scenario:** SC-03
- **Requirements:** REQ-03
- **Priority:** P1
- **Preconditions:** Sign-up page loaded.
- **Test data:** None (inspection only).

**Steps:**
1. Read the options of the listbox controlled by Select Month.
2. Record option count, order, and initial selected state.

**Expected result:**
- Exactly 12 options in order: January, February, March, April, May, June, July, August, September, October, November, December.
- No option is selected initially.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-05 — Day dropdown option set

- **Scenario:** SC-03
- **Requirements:** REQ-03
- **Priority:** P1
- **Preconditions:** Sign-up page loaded.
- **Test data:** None (inspection only).

**Steps:**
1. Read the options of the listbox controlled by Select Day.
2. Record option count, first/last value, and order.

**Expected result:**
- Exactly 31 options: `1` through `31` in ascending order.
- No option is selected initially.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-06 — Year dropdown option range

- **Scenario:** SC-03
- **Requirements:** REQ-03
- **Priority:** P1
- **Preconditions:** Sign-up page loaded.
- **Test data:** None (inspection only).

**Steps:**
1. Read the options of the listbox controlled by Select Year.
2. Record option count, first value, last value, and ordering.

**Expected result:**
- First option `2026`, last option `1876`, descending order, 151 options total.
- No option is selected initially.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-07 — Gender dropdown option set

- **Scenario:** SC-04
- **Requirements:** REQ-04
- **Priority:** P1
- **Preconditions:** Sign-up page loaded.
- **Test data:** None (inspection only).

**Steps:**
1. Read the options of the listbox controlled by Gender.
2. Record option count, labels, and initial selected state.

**Expected result:**
- Exactly 3 options: Female, Male, Custom.
- No option is selected initially.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-08 — Month combobox opens and selection updates control

- **Scenario:** SC-05
- **Requirements:** REQ-03
- **Priority:** P1
- **Preconditions:** Sign-up page loaded; no fields filled.
- **Test data:** Month option `January`.

**Steps:**
1. Click the Select Month combobox.
2. Verify that its listbox becomes visible and `aria-expanded="true"`.
3. Select the `January` option.
4. Verify the combobox display text and collapsed state.

**Expected result:**
- Before selection, listbox is available with Month options.
- After selecting January, the combobox displays `January` (or equivalent selected-text value), `aria-expanded` returns to `false`, and the selected option is marked selected.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-09 — Password input masks entered characters

- **Scenario:** SC-06
- **Requirements:** REQ-05
- **Priority:** P1
- **Preconditions:** Sign-up page loaded.
- **Test data:** Synthetic dummy value `Qa!Passw0rd#2026` (not a real credential).

**Steps:**
1. Type the synthetic dummy value into the Password field.
2. Inspect the field's `type`, value length, and snapshot rendering.
3. Do not click Submit.

**Expected result:**
- Field remains `type="password"`.
- Value length is 16 characters; characters are masked in the visual/accessibility snapshot.
- No form submission occurs.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-10 — Empty-form Submit is blocked with validation feedback

- **Scenario:** SC-07
- **Requirements:** REQ-06
- **Priority:** P0
- **Preconditions:** Fresh sign-up page; all fields empty.
- **Test data:** None (empty form).

**Steps:**
1. Confirm all required fields are empty.
2. Click the Submit control exactly once.
3. Wait briefly for any validation response; record URL/title, validation messages/alerts, and `aria-invalid` states of fields.
4. Stop immediately if a CAPTCHA, rate-limit, or unexpected account-creation screen appears.

**Expected result:**
- Page stays on the sign-up page (no account created, no success/confirmation screen).
- Observable validation feedback appears for required fields (error text/alert or `aria-invalid="true"` on required controls).
- No CAPTCHA bypass or repeated attempts.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-11 — Obviously invalid contact value is rejected

- **Scenario:** SC-08
- **Requirements:** REQ-06
- **Priority:** P1
- **Preconditions:** Fresh sign-up page; all fields empty.
- **Test data:** `not-an-email` in `Mobile number or email`.

**Steps:**
1. Fill the `Mobile number or email` field with `not-an-email`.
2. Click the Submit control exactly once.
3. Wait briefly; record URL/title, the field's `aria-invalid` state, and any visible error message mentioning mobile number/email.
4. Stop immediately if a CAPTCHA, rate-limit, or unexpected account-creation screen appears.

**Expected result:**
- Page stays on the sign-up page; no account is created.
- The contact field or validation area shows observable rejection/error feedback for the invalid contact value.
- No repeated submission attempts.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-12 — Informational and legal links are present with expected hrefs

- **Scenario:** SC-09
- **Requirements:** REQ-07
- **Priority:** P2
- **Preconditions:** Sign-up page loaded.
- **Test data:** None (inspection only).

**Steps:**
1. Inspect links inside the sign-up content area.
2. Record link text, `href`, and accessible name.

**Expected result:**
- The following links are present with the observed targets:
  - `Learn why we ask for your contact information` → `/help/297947214257999/?helpref=uf_share`
  - `Learn more` → `/help/637205020878504`
  - `Terms` → `/terms.php`
  - `Privacy Policy` → `/policy.php`
  - `Cookies Policy` → `/help/cookies`
- Each link has a non-empty accessible name.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-13 — Keyboard Tab navigation reaches form controls and Submit

- **Scenario:** SC-10
- **Requirements:** REQ-02, REQ-08
- **Priority:** P1
- **Preconditions:** Fresh sign-up page loaded at 1280×720; no mouse interaction required.
- **Test data:** None.

**Steps:**
1. Reload the page to reset focus.
2. Press `Tab` repeatedly (up to 35 times), recording the active element's tag, role, and accessible name each time.
3. Stop early if all primary form controls and Submit have been reached.

**Expected result:**
- Tab navigation reaches First name, Last name, Birthday Month/Day/Year comboboxes, Gender combobox, Mobile number or email, Password, and Submit.
- No keyboard trap prevents reaching the Submit control.
- Focused controls expose meaningful accessible names.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-14 — Mobile layout at 390×844 has no horizontal overflow

- **Scenario:** SC-11
- **Requirements:** REQ-09
- **Priority:** P1
- **Preconditions:** Sign-up page loaded.
- **Test data:** None.

**Steps:**
1. Resize viewport to 390×844.
2. Confirm the page recalculates layout (`document.readyState === "complete"`).
3. Measure `document.documentElement.scrollWidth` vs `window.innerWidth` and check horizontal bounds of required form controls and Submit.
4. Capture a full-page mobile screenshot.
5. Restore viewport to 1280×720.

**Expected result:**
- No horizontal page overflow (`scrollWidth <= innerWidth + 1`).
- All required form controls and Submit have non-zero layout boxes and remain within the viewport's horizontal bounds.
- Mobile screenshot is stored as evidence.

**Actual / Status:** See `docs/test-execution-results.md`.

---

## TC-15 — Full valid registration / CAPTCHA boundary

- **Scenario:** SC-12
- **Requirements:** REQ-10 and project safety policy
- **Priority:** —
- **Preconditions:** Not executed.
- **Test data:** None (would require synthetic identity + real submission).

**Steps (not executed):**
1. Fill all required fields with synthetic data.
2. Select valid Birthday and Gender.
3. Submit the form, which could create a real account and/or trigger CAPTCHA/OTP/anti-abuse controls.

**Expected result / Disposition:**
- **Not executed.** Completing this flow could create a real Facebook account and/or require CAPTCHA/OTP. Bypassing or automating around CAPTCHA/OTP is prohibited by the project safety policy.
- Recorded as `BLOCKED` with the reason “real registration / protected anti-abuse boundary”.

**Actual / Status:** See `docs/test-execution-results.md`.
