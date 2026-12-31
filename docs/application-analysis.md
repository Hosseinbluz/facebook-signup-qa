# Application Analysis — Facebook Sign-Up Page

- **Application Under Test (AUT):** https://www.facebook.com/r.php
- **Analysis date:** 2026-12-31
- **Browser:** Google Chrome via Playwright MCP (headless, isolated), default viewport 1280×720
- **Scope:** Black-box, read-only inspection of the initial sign-up page and its DOM/accessibility structure. No account was created and no valid registration was submitted.

## 1. Page Identity

| Item | Observed value |
|---|---|
| Final URL | `https://www.facebook.com/r.php` |
| Page title | `Sign Up for Facebook` |
| Document language | `en` |
| Main heading | `Get started on Facebook with a Meta Account` (level 1) |
| Page status at inspection | `complete` |
| Sign-up form visible | Yes |
| CAPTCHA / challenge visible on initial load | No iframe and no CAPTCHA marker detected |
| Native `<form>` elements | `0` (the UI is composed of React-style controls) |

The page starts with a “Back” control, Meta logo, the Meta Account heading, the explanatory sentence “A Meta Account lets you access multiple Meta technologies, like Facebook, easily and securely.” and the statement:

> All fields are required unless marked optional.

## 2. Form Controls Observed

| Field | Control | Accessible name / label | Required | Additional observed attributes |
|---|---|---|---|---|
| First name | `<input type="text">` | First name | Yes (`aria-required="true"`) | `autocomplete="given-name"`, `inputmode="text"`, `aria-invalid="false"` |
| Last name | `<input type="text">` | Last name | Yes (`aria-required="true"`) | `autocomplete="family-name"`, `inputmode="text"`, `aria-invalid="false"` |
| Mobile number or email | `<input type="text">` | Mobile number or email | Yes (`aria-required="true"`) | `autocomplete="email"`, `inputmode="text"`, `aria-invalid="false"` |
| Password | `<input type="password">` | Password | Yes (`aria-required="true"`) | `autocomplete="new-password"`, `inputmode="text"`, `aria-invalid="false"`, value masked |
| Birthday — Month | `div[role="combobox"]` | Select Month | Yes (`aria-required="true"`) | `aria-haspopup="listbox"`, `aria-expanded="false"`, placeholder “Month” |
| Birthday — Day | `div[role="combobox"]` | Select Day | Yes (`aria-required="true"`) | `aria-haspopup="listbox"`, `aria-expanded="false"`, placeholder “Day” |
| Birthday — Year | `div[role="combobox"]` | Select Year | Yes (`aria-required="true"`) | `aria-haspopup="listbox"`, `aria-expanded="false"`, placeholder “Year” |
| Gender | `div[role="combobox"]` | Gender | Yes (`aria-required="true"`) | `aria-haspopup="listbox"`, `aria-expanded="false"`, placeholder “Select your gender” |

Notes:
- No `maxlength`, `minlength`, or `pattern` attributes were present on the four text/password inputs at inspection time.
- No native `<select>` or `<textarea>` controls were found; Birthday and Gender use custom `role="combobox"` controls backed by `role="listbox"` / `role="option"` elements.
- The visible labels for the contact and password controls are associated through `aria-label`; the name inputs use visible `<label>` text.

## 3. Dropdown Options Observed

| Dropdown | Options observed |
|---|---|
| Month | January through December (12 options) |
| Day | 1 through 31 (31 options) |
| Year | 2026 down to 1876 (descending; 151 options) |
| Gender | Female, Male, Custom |

At initial load, no option was selected (`aria-selected="false"`) and each combobox displayed its placeholder text.

## 4. Buttons, Actions, and Informational Text

| Control | Role | Observed accessible name | Initial state |
|---|---|---|---|
| Back | `button` / `div[role="button"]` | Back (icon button) | Visible |
| Birthday information | `button` / `div[role="button"]` | Click for more information about entering birthday | Collapsed (`aria-expanded="false"`) |
| Gender information | `button` / `div[role="button"]` | Click for more information about selecting gender | Collapsed (`aria-expanded="false"`) |
| Submit | `div[role="button"]` | Submit | Visible; no `disabled` attribute observed |
| Existing account | `div[role="button"]` | I already have an account | Visible |

Informational text includes:
- “You may receive notifications from us.”
- “People who use our service may have uploaded your contact information to Facebook.”
- “By tapping Submit, you agree to create an account and to Facebook's Terms.”

## 5. Links Observed

| Link text | `href` |
|---|---|
| Learn why we ask for your contact information | `/help/297947214257999/?helpref=uf_share` |
| Learn more | `/help/637205020878504` |
| Terms | `/terms.php` |
| Privacy Policy | `/policy.php` |
| Cookies Policy | `/help/cookies` |

Footer language options observed: `English (US)`, `Deutsch`, `Türkçe`, `Polski`, `Italiano`, `Română`, `Français (France)`, `More languages…`. Footer links include `Sign Up` (`/reg/`), `Log In` (`/login/`), plus Meta/company links.

## 6. Accessibility and Layout Observations

- Page language is declared as English (`lang="en"`).
- Main heading is an `h1`; form controls expose accessible names and required state through ARIA.
- All form controls are keyboard-focusable in the DOM (`tabindex="0"` on custom comboboxes/buttons; native inputs are focusable).
- At 1280×720 the full form and footer are reachable by scrolling.
- At 390×844 the form remained rendered; a mobile screenshot was captured for review.
- The page has no visible CAPTCHA on initial load. CAPTCHA/OTP/anti-abuse behavior after a valid submission was **not** tested and is outside the safe test boundary.

## 7. Unknowns / Items Requiring Careful Testing

The following could not be established from black-box initial inspection and require either controlled client-side checks or are intentionally out of scope for safe execution:

- Server-side validation rules for name characters/length, contact format, password policy, age limits, and duplicate accounts.
- Exact behavior when the Submit control is activated with empty or invalid values (client-side errors vs. server response).
- Whether a CAPTCHA, OTP, rate limit, or login wall appears after a valid registration attempt.
- Post-submission flows (confirmation code, account creation, CAPTCHA challenges).
- Localization of the page beyond the visible language selector.

## 8. Evidence

| Evidence | Path |
|---|---|
| Desktop initial screenshot (1280×720, full page) | `docs/evidence/screenshots/01-signup-initial-desktop-1280x720.png` |
| Mobile initial screenshot (390×844, full page) | `docs/evidence/screenshots/02-signup-initial-mobile-390x844.png` |
| Accessibility/DOM snapshot of initial page | `docs/evidence/snapshots/01-signup-initial-snapshot.md` |

## 9. Safety Note

Analysis only opened the public sign-up page, inspected its DOM and accessibility tree, and captured screenshots. No personal data was entered, no account was created, no CAPTCHA was bypassed, and no direct API calls to Facebook were made.
