# Test Scenarios — Facebook Sign-Up Page

- **AUT:** https://www.facebook.com/r.php
- **Date:** 2026-12-31
- **Source of truth:** `docs/application-analysis.md` (observed page structure and accessibility data)
- **Approach:** Risk-based, evidence-first black-box UI testing. Scenarios are written before test cases; scenarios describe what to verify, while test cases define exact steps and expected results.

## 1. Scope and Safety Boundary

Included:
- Initial page rendering and content.
- Form structure, required indicators, labels, and control types.
- Custom Birthday and Gender dropdown options and selection behavior.
- Basic text/password input behavior and password masking.
- Safe client-side validation checks with incomplete/invalid synthetic data.
- Informational/legal links, keyboard basics, and responsive layout.

Excluded / not executed:
- Creating a real Facebook account.
- Submitting a complete valid registration.
- Solving, bypassing, disabling, or automating around CAPTCHA, OTP, rate limits, or anti-bot controls.
- Direct calls to internal Facebook APIs.
- Real personal data or third-party identities.

If a test reaches a CAPTCHA, OTP, login wall, or rate limit, execution stops and the test is recorded as `BLOCKED`.

## 2. Requirements Identified from Observation

| ID | Requirement | Evidence source |
|---|---|---|
| REQ-01 | The sign-up page must load at `/r.php` with title `Sign Up for Facebook` and the main heading `Get started on Facebook with a Meta Account`. | Initial page snapshot |
| REQ-02 | The form must expose First name, Last name, Mobile number or email, Password, Birthday (Month/Day/Year), and Gender as required controls with accessible names. | DOM inspection, ARIA attributes |
| REQ-03 | The Month dropdown must offer January–December; Day must offer 1–31; Year must offer 2026–1876. | `role="option"` inspection |
| REQ-04 | Gender must offer Female, Male, and Custom options. | `role="option"` inspection |
| REQ-05 | Password input must mask entered characters and declare itself as a password field. | `type="password"` and accessible name |
| REQ-06 | Submitting an empty or invalid form must not create an account; required/invalid fields must be rejected with observable validation feedback. | Required indicators, form purpose |
| REQ-07 | The page must expose the observed informational and legal links (Terms, Privacy Policy, Cookies Policy, contact info help links) with valid targets. | Link inspection |
| REQ-08 | Form controls must be keyboard-reachable and expose accessible names/roles. | `tabindex`, labels, ARIA roles |
| REQ-09 | At a mobile viewport (390×844), the form remains rendered and usable without horizontal page overflow. | Responsive check |
| REQ-10 | The page must not expose a CAPTCHA challenge on initial load; protected submission flow is not tested or bypassed. | Initial DOM inspection and safety policy |

## 3. Test Scenarios

| Scenario ID | Scenario | Objective | Requirements | Type | Planned test cases |
|---|---|---|---|---|---|
| SC-01 | Page load and core content | Verify that the public sign-up page loads with correct title, heading, form, and no initial challenge. | REQ-01, REQ-10 | Smoke / Functional | TC-01 |
| SC-02 | Form structure and required indicators | Verify all required controls exist with the expected labels and ARIA required state. | REQ-02 | Functional / Accessibility | TC-02, TC-03 |
| SC-03 | Birthday dropdown options | Verify Month, Day, and Year option sets and boundaries. | REQ-03 | Functional / Boundary | TC-04, TC-05, TC-06 |
| SC-04 | Gender dropdown options | Verify the available gender options and default placeholder. | REQ-04 | Functional | TC-07 |
| SC-05 | Dropdown selection behavior | Verify that opening a custom combobox shows its listbox and selecting an option updates the control. | REQ-03, REQ-04 | Functional / Interaction | TC-08 |
| SC-06 | Password masking | Verify password input masks characters and uses `type="password"`. | REQ-05 | Functional / Security UI | TC-09 |
| SC-07 | Empty-form validation | Verify Submit with all fields empty is blocked and validation feedback is shown. | REQ-06 | Negative / Validation | TC-10 |
| SC-08 | Invalid contact validation | Verify an obviously invalid email value in “Mobile number or email” is rejected with observable feedback. | REQ-06 | Negative / Validation | TC-11 |
| SC-09 | Informational and legal links | Verify observed help/legal links are present with expected targets. | REQ-07 | Functional / Content | TC-12 |
| SC-10 | Keyboard accessibility basics | Verify Tab navigation reaches form controls and respects accessible names. | REQ-08 | Accessibility / Keyboard | TC-13 |
| SC-11 | Mobile responsive layout | Verify form renders at 390×844 without horizontal overflow and key controls remain visible in the layout. | REQ-09 | Responsive / UI | TC-14 |
| SC-12 | Protected registration boundary | Full valid registration is outside safe test scope; record as blocked/not executed rather than bypassing CAPTCHA/OTP. | REQ-10, safety policy | Boundary / Out-of-scope | TC-15 |

## 4. Traceability Summary

- REQ-01 → TC-01
- REQ-02 → TC-02, TC-03, TC-13
- REQ-03 → TC-04, TC-05, TC-06, TC-08
- REQ-04 → TC-07, TC-08
- REQ-05 → TC-09
- REQ-06 → TC-10, TC-11
- REQ-07 → TC-12
- REQ-08 → TC-13
- REQ-09 → TC-14
- REQ-10 → TC-01, TC-15

## 5. Entry and Exit Criteria

Entry:
- `docs/application-analysis.md` completed and page reachable.
- Playwright MCP connected with Chrome.

Exit:
- All planned safe test cases executed or explicitly marked `BLOCKED`/`NOT RUN`.
- Results recorded with evidence links and timestamps.
- Failures reviewed for whether they are application defects, test-script issues, or environment/safety blockers.
- Results written to Google Sheet and repository documents.
