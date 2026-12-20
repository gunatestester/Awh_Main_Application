# Web & Core Test Automation — Framework Rules

> **Core Principles ("One Knife Cuts All", "Respective File, Respective Task", & "Option B Venus POM"):** Each layer and file performs only its own job with zero cross-interference. Generic mechanics live once in `BasePage.ts` & `src/utils/*`; Page Objects expose atomic `Venus`-style UI control methods with static logs; `src/configs/*.json` owns all URLs; Excel owns 100% of test data, credentials, and expected patterns.

---

## 1. Layer 1 — Common Framework (`src/pages/BasePage.ts` & `src/utils/*`)

1. **Generic Responsibilities Only:**
   - `BasePage.ts` encapsulates all Playwright browser interactions, waits, state/attribute readers, dynamic XPath parameterization, and screenshots.
   - `src/utils/*` holds reusable assertions (`assertions.ts`), generic helpers (`helpers.ts`), Excel/config loaders (`testDataLoader.ts`, `env.ts`), custom exceptions (`exceptions.ts`), and logging/reporting (`logger.ts`, `ConsoleStepReporter.ts`).
2. **Zero Application Test Data:**
   - Never place application URLs, emails, passwords, usernames, roles, or test scenario IDs inside `BasePage.ts` or `src/utils/*`.
3. **Strict Config & Excel Sources (Zero `.env` URL/Credential Overrides & Zero `||` Fallbacks):**
   - Environment URLs (`baseURL`, `apiBaseURL`, `orchBaseURL`) come **only** from `src/configs/<ENV>.json` via `getEnvConfig()` — never from `.env`.
   - Test credentials and test data come **only** from Excel (`sample/web/*.xlsx`, `sample/api/*.xlsx`) — never from `.env`.
   - Never write `|| '...'` fallback chains for URLs, credentials, Excel fields, or test parameters; missing configuration or Excel data must fail fast.

---

## 2. Layer 2 — Page Objects (`src/pages/*.ts`, e.g., `LoginPage.ts`)

1. **Strict `Venus` Page Object Structure (Option B):**
   - Declare all UI element locators directly as `private readonly` XPath string class fields at the top of the class (`private readonly usernameInput = "//..."`) — **never** declare `Locator` fields or call `page.locator(...)` inside `constructor(page)` (keep `constructor(page: Page) { super(page); }` clean). `BasePage` resolves all string locators automatically.
   - Declare all step log strings as static class fields (`private readonly ...Log = "..."`) at the top of the class matching `ConsoleStepReporter`'s internal action prefixes (`Navigating `, `Clicking `, `Selecting `, `Entering `, `Clearing `, `Waiting `, `Verifying `, `Reading `, `Typing `, `Submitting `, `Pressing `, `Opening `, `Closing `, `Blurring `). Pass the static `this.*Log` field into **every** `BasePage` method call so every action prints live user-friendly progress in the terminal. **Never** use `${...}` string interpolation or inline log literals inside `super.*` / `this.*` calls.
2. **Atomic Single-Action Methods Only (No Composite Flows & No Built-In Playwright Calls):**
   - Expose **only** atomic, single-action UI methods for each screen's actual controls (`open`, `enterUsername`, `enterPassword`, `clickLogin`, `isErrorVisible`, `getErrorMessage`, etc.) using **only** `BasePage` common framework methods (`navigateTo`, `waitForElementToBeVisible`, `enterValueForInputElement`, `clickOnElement`, `isElementVisible`, `getElementText`, etc.) — **never** call raw/built-in Playwright methods (`page.fill`, `page.click`, `locator.waitFor`, etc.) inside Page Objects.
   - **Never** combine multiple UI steps into composite helper methods (e.g., `login(user, pass)`) inside a Page Object — multi-step user journeys belong in `.spec.ts` files.
   - Reuse the **same** Page Object and its atomic methods across all user roles and test scenarios via Excel rows — **never** create separate Page Objects or duplicate methods per role or per test case (`TC-*`).
3. **Zero Hardcoded Timeouts, Logic, or Assertions Inside Pages:**
   - **Never** hardcode numeric timeouts (`8000`, `3000`, `waitForTimeout`, `Thread.sleep`-style waits) inside Page Objects or specs — rely on Playwright auto-waiting via `BasePage` methods.
   - Zero `||` fallback defaults, zero `for + waitForTimeout` polling loops, zero raw `page.evaluate` / `locator.waitFor` / `locator.count`, zero expected-data comparisons, and zero `expect()` inside Page files.
4. **Strict Per-Page Isolation:**
   - Each Page Object owns only its own screen's locators and atomic UI actions (`LoginPage.ts` — Login screen only).
   - Shared global shell controls (left sidebar links, top header Notifications bell, Logout) live once in `NavigationPage.ts` — never duplicate them in other Page Objects.
   - Screen-specific validation, modal, and toast popups belong on that screen's own Page Object (via `BasePage` helpers), and `.spec.ts` files combine `NavigationPage` with the target screen Page Object.

---

## 3. Layer 3 — Specs (`src/tests/web/*.spec.ts`) & Excel (`sample/web/*.xlsx`)

1. **Uniform Direct Excel Row Pattern (Zero Hardcoding):**
   - Specs load typed `row` objects from Excel (`getAllLoginRows()`, `getLoginExcelData(id)`) and URLs from `getEnvConfig()`.
   - Multi-step UI sequences (`open` -> `enterUsername` -> `enterPassword` -> `clickLogin`) are orchestrated directly in `.spec.ts` using `row` values (`row.Email`, `row.Password`, `row.ExpectedUrlPattern`, etc.).
   - Never hardcode URLs, credentials, or expected regexes inside `.spec.ts` or `.env`.
2. **Clean Assertion Separation:**
   - Verify outcomes strictly in `.spec.ts` using `src/utils/assertions.ts` and Playwright `expect`.
   - Keep `src/api/*`, `src/tests/api/*`, and `sample/api/*` untouched unless explicitly requested.

---

## 4. Safety & Verification Discipline

1. **Protect Working Locators & Coverage:** Preserve verified live-DOM selectors and validate `npx tsc --noEmit` and `playwright --list` after edits.
2. **Honest Classification:** Report observed results (`PASS`, `FAIL`, `BLOCKED`, `NEEDS INVESTIGATION`) truthfully based on actual tool output — never fake passes.
