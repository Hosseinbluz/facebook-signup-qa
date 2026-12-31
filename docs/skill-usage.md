# Skill Usage

- **Discovery date:** 2026-12-30
- **Phase:** Phase 1 — Repository and Environment Audit
- **Skill registries inspected:** `C:\Users\Lenovo\.agents\skills` (29 global skills), `E:\opencode\.claude\skills` (project skill `playwright-cli`), `C:\Users\Lenovo\.claude\skills` (`graphify`), plus the runtime-provided skill catalog (including built-ins `browser`, `opencode`, and `report`).
- **No skills were installed, modified, or created.** No new project skill was authored.

## Important distinction

Phase 1 verified the **Playwright MCP server** directly with a safe `data:` URL navigation. A connected MCP server is tooling, not an Agent Skill. No Skill materially drove browser execution in Phase 1; the entries below document inspected, selected, and rejected Skills for the project phases ahead.

## Inspection coverage

Complete `SKILL.md` files were read for the Skills judged potentially relevant to a black-box web UI QA project:

- `playwright-skill`
- `playwright-cli` (project-level)
- `playwright-e2e`
- `playwright-advance-e2e`
- `playwright-test-step`
- `playwright-mobile-web`
- `cross-browser-testing`
- `accessibility-a11y-enhanced`
- `boundary-value-generator`
- `regression-suite-bug-reports`
- `javascript-testing-patterns`
- `visual-regression`
- `allure-report-generator`
- `flaky-test-doctor`
- `playwright-api`
- `playwright-network-testing`
- `codexqa-jev-browser`

The remaining installed Skills were classified as not applicable from their verified installed names, paths, and runtime descriptions; installing or deep-reading them would not change the black-box, UI-only scope of this project. They are listed in the exclusion table below for completeness.

## Selected / applicable Skills

| Skill | Location | Purpose | Relevant instructions | Planned use and phase | Actual Phase 1 contribution | Limitations |
|---|---|---|---|---|---|---|
| `playwright-skill` | `C:\Users\Lenovo\.agents\skills\playwright-skill\SKILL.md` | Complete browser automation: reusable scripts, screenshots, responsive/UX checks, link checks, login flows | Use Playwright-driven, reusable scripts; inspect the live page; collect evidence screenshots; prefer deterministic waits over arbitrary sleeps; auto-detection of local dev servers is not applicable to a remote production URL | Primary candidate for Phase 2 application analysis and Phase 7 controlled execution | None yet — inspected and selected only | Requires a working Node/Playwright setup; the target repository has no dependencies yet. Any installation needs approval. Must not submit a real registration or bypass protections. |
| `playwright-cli` | `E:\opencode\.claude\skills\playwright-cli\SKILL.md` | Project-scoped Playwright CLI browser interaction | Snapshot before acting; manage tabs/sessions; take screenshots; keep interactions explicit and inspectable | Alternative or complement for Phase 2/7 browser sessions and evidence capture | None yet — inspected and selected only | Available only in the current OpenCode project scope (`E:\opencode`); uses a separate browser context, so no reliance on the user's personal browser session. |
| `boundary-value-generator` | `C:\Users\Lenovo\.agents\skills\boundary-value-generator\SKILL.md` | Generate numeric, string-length, date, collection, and domain boundary cases | Partition inputs and calculate exact boundaries (min, min±1, max, max±1, empty/maximum sizes); pair each case with an expected result | Phase 4 test scenarios, Phase 5 test cases, and Phase 6 synthetic test data | None yet — inspected and selected only | Frontend validation limits may not be observable until a value is entered; backend-only rules must remain labeled as unknown/assumed, not invented. |
| `accessibility-a11y-enhanced` | `C:\Users\Lenovo\.agents\skills\accessibility-a11y-enhanced\SKILL.md` | WCAG, ARIA, keyboard, focus, and contrast checking | Check keyboard reachability/order, accessible names and roles, label associations, focus visibility, and automated axe-style checks where available | Limited manual/snapshot accessibility checks in Phases 2, 4, and 7 | None yet — inspected and selected only | The target repository does not have axe/pa11y tooling installed. Scope is a live third-party page, so only safe, observable checks can be claimed; this will not be presented as a full WCAG audit. |
| `playwright-mobile-web` | `C:\Users\Lenovo\.agents\skills\playwright-mobile-web\SKILL.md` | Mobile emulation, responsive viewports, touch interactions | Use mobile viewport/device descriptors, touch emulation, and responsive checks | Limited responsive/viewport checks in Phases 2 and 7 | None yet — inspected and selected only | Emulation is not a physical-device test. Some example instructions use fixed waits; those conflict with deterministic state-based waits and should not be copied blindly. |

## Partially applicable / reserve Skills

| Skill | Location | Purpose | Relevant instructions | Status / planned use | Actual Phase 1 contribution | Limitations |
|---|---|---|---|---|---|---|
| `playwright-e2e` | `C:\Users\Lenovo\.agents\skills\playwright-e2e\SKILL.md` | E2E patterns with Page Objects and fixtures | Could structure repeatable scripts, selectors, and fixtures if a larger suite is justified | Reserve for Phase 7 only if repeatable scripts need structure | None yet | A full POM framework is disproportionate to a single external sign-up page with a small evidence-focused suite. |
| `playwright-test-step` | `C:\Users\Lenovo\.agents\skills\playwright-test-step\SKILL.md` | `test.step`, evidence attachments, annotations, soft assertions | Use readable steps and attach evidence to executed checks if using `@playwright/test` | Possible support for Phase 7 evidence organization | None yet | Target repository does not yet have `@playwright/test` installed. |
| `playwright-advance-e2e` | `C:\Users\Lenovo\.agents\skills\playwright-advance-e2e\SKILL.md` | 8-layer enterprise E2E framework with Docker/CI/reporting | Heavy layered architecture, fixtures, generators, CI pipelines | Not selected; over-engineered for this portfolio scope | None yet | Requires substantial scaffold/dependencies and would distract from evidence-first QA deliverables. |
| `cross-browser-testing` | `C:\Users\Lenovo\.agents\skills\cross-browser-testing\SKILL.md` | Cross-browser checks and visual/feature comparison | Run equivalent checks across Chrome, Firefox, Safari, Edge; record browser/version | Chrome-only checks possible; broader plan only if browsers are supplied | None yet | Only Chrome was detected; Edge/Firefox are absent at standard paths and Safari is unavailable on Windows. No multi-browser claims will be made without installing browsers. |
| `regression-suite-bug-reports` | `C:\Users\Lenovo\.agents\skills\regression-suite-bug-reports\SKILL.md` | Turn confirmed bug reports into regression cases | Map each verified defect to a reproducible regression scenario | Conditional use in Phase 8 only if confirmed defects exist | None yet | No bug reports or confirmed defects exist yet. |
| `visual-regression` | `C:\Users\Lenovo\.agents\skills\visual-regression\SKILL.md` | Screenshot baseline and diff comparison | Capture stable baselines and compare pixel differences | Reserve; manual state screenshots are likely sufficient for evidence | None yet | Dynamic third-party content and changing regional content can create false diffs; baseline tooling is not installed. |
| `allure-report-generator` | `C:\Users\Lenovo\.agents\skills\allure-report-generator\SKILL.md` | Rich Allure reporting with trends/categories | Allure result files, categories, environment metadata, history | Not selected | None yet | Adds dependencies/CI reporting beyond the required Markdown/CSV deliverables. |
| `flaky-test-doctor` | `C:\Users\Lenovo\.agents\skills\flaky-test-doctor\SKILL.md` | Diagnose flaky failures from reports/traces | Classify failures by evidence; never auto-modify tests; require approval for quarantine | Not selected in current scope | None yet | No automated suite history exists yet; policy also prohibits auto-modifying or quarantining tests without approval. |
| `codexqa-jev-browser` | `C:\Users\Lenovo\.agents\skills\codexqa-jev-browser\SKILL.md` | Jev browser CLI with indexed actions and case replay/exploration | Skill instructions call for `npm install` in its directory; `auto`/`generate` also need model API key configuration; verify reports after runs | Not selected in Phase 1; possible alternative only with approval | None yet — inspected only | Dependency state was not verified and no install was performed. Playwright MCP is already connected and verified. The skill was not executed. |

## Not applicable to the current scope

| Skill(s) | Location | Reason not selected |
|---|---|---|
| `playwright-api` | `C:\Users\Lenovo\.agents\skills\playwright-api\SKILL.md` | API testing is outside scope and backend/prohibited API testing is explicitly excluded. |
| `playwright-network-testing` | `C:\Users\Lenovo\.agents\skills\playwright-network-testing\SKILL.md` | Request interception/mocking and network manipulation are not needed for UI observation and risk altering behavior. |
| `api-contract-validator` | `C:\Users\Lenovo\.agents\skills\api-contract-validator\SKILL.md` | No OpenAPI/consumer contract validation is in scope. |
| `k6-performance` | `C:\Users\Lenovo\.agents\skills\k6-performance\SKILL.md` | Load/performance testing of a live third-party production service is prohibited. |
| `zap-security-scanner` | `C:\Users\Lenovo\.agents\skills\zap-security-scanner\SKILL.md` | Active vulnerability scanning of a third-party production site is unauthorized and prohibited. |
| `ci-pipeline-optimizer` | `C:\Users\Lenovo\.agents\skills\ci-pipeline-optimizer\SKILL.md` | No CI pipeline or large test suite exists. |
| `javascript-testing-patterns` | `C:\Users\Lenovo\.agents\skills\javascript-testing-patterns\SKILL.md` | Focuses on unit/integration testing with Jest/Mocha against owned application code; this is a black-box external UI project. |
| `codexqa-change-analysis`, `codexqa-code-analyzer`, `codexqa-code-reviewer`, `codexqa-code-wiki`, `codexqa-defect-analyzer`, `codexqa-requirement-analyzer`, `codexqa-rootcause-analyzer`, `codexqa-skill-router`, `codexqa-testdata-generator` | `C:\Users\Lenovo\.agents\skills\<skill>\SKILL.md` | These target owned source code, requirement documents, stack traces, diffs, or backend test-data creation. The AUT is a live third-party UI with no local source, no requirement document, no stack traces, and no authorized backend access. |
| `graphify` | `C:\Users\Lenovo\.claude\skills\graphify\SKILL.md` | Knowledge-graph extraction is not needed for the required deliverables. |
| `opencode` | Runtime-provided skill | OpenCode product/configuration help only; not a QA execution Skill. |
| `report` | Runtime-provided skill | For reporting OpenCode product issues via GitHub CLI; not for QA defect reports. |
| `browser` | Runtime-provided skill (in-app browser) | Available reserve, but Playwright MCP is already connected and independently verified. |
| `codexqa-testcase-generator` | Not present in the installed registry | Not installed; cannot be used. |

## Usage summary for Phase 1

- **Skills actually used in Phase 1:** none for execution or deliverables. The audit used direct filesystem reads, shell diagnostics, HTTP metadata checks, and a direct Playwright MCP probe.
- **Skills inspected and selected for future phases:** `playwright-skill`, `playwright-cli`, `boundary-value-generator`, `accessibility-a11y-enhanced`, and `playwright-mobile-web`.
- **Reserve/partial:** `playwright-e2e`, `playwright-test-step`, `cross-browser-testing`, `regression-suite-bug-reports`, `visual-regression`, `allure-report-generator`, `flaky-test-doctor`, and `codexqa-jev-browser`.
- **No Skill usage will be claimed in later reports unless the Skill actually influences execution.** This document will be updated after each phase with concrete contributions.
