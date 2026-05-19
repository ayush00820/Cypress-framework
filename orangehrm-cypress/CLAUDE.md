# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Purpose

Cypress automation framework built for **learning Cypress deeply**, not just shipping tests. The user is using this project to build mental models of Cypress idioms, the Page Object Model, and stable selector strategy. Treat every task as a teaching opportunity — see *Learning Mode Rules* below.

## Target Application

- **URL**: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- **Credentials**: `Admin` / `admin123`
- **Tech**: Vue.js front-end, styled with `oxd-*` CSS classes
- **No `data-cy` hooks** — selectors must work against the real production DOM

## Architecture

- **Pattern**: Page Object Model (POM).
- **Base class**: `cypress/pages/BasePage.js` — all page objects extend this (`visit`, `getTitle`, `waitForLoad`, `getUrl`).
- **Page objects** are exported as **singletons** (`export default new LoginPage()`) so specs `import` a ready-to-use object instead of constructing one.
- **Selectors** are defined as **getters** inside page classes that return Cypress chains (e.g. `get usernameInput() { return cy.get('input[name="username"]'); }`).
- **Action methods** return `this` to enable chaining: `LoginPage.visit().enterUsername(u).enterPassword(p).submit()`.
- **Test specs** orchestrate flows — they **never contain raw selectors**. If you find yourself reaching for `cy.get('.oxd-...')` inside a spec, move it into the page object.
- **Components**: reusable UI fragments (Sidebar, Header) live under `cypress/pages/components/`.
- **Custom commands** in `cypress/support/commands.js` — currently `loginViaUI`, `loginAsAdmin`, `loginWithSession`.
- **Fixtures**: JSON test data in `cypress/fixtures/`.

## Folder Structure

- `cypress/e2e/` — specs organized by module (`auth/`, `dashboard/`, `pim/`, `leave/`, …)
- `cypress/pages/` — Page Object classes
- `cypress/pages/components/` — reusable UI components (Sidebar, Header, …)
- `cypress/fixtures/` — JSON test data (`users.json`, `test-data.json`)
- `cypress/support/` — custom commands (`commands.js`) and global hooks (`e2e.js`)
- `cypress/utils/` — helpers (`dataGenerator.js`), constants (`constants.js`)
- `cypress/config/` — per-environment JSON (`staging.json`, `dev.json`); loaded by `setupNodeEvents` and merged onto `baseUrl` + `Cypress.env`. Add a new env by dropping in a new file — no code change needed.
- `reports/` — mochawesome JSON output (one file per spec) and merged HTML

## Selector Priority

Use selectors in this order, falling back only when the higher option isn't available:

1. `input[name="..."]` — stable HTML attributes
2. `button[type="submit"]` — semantic attributes
3. `cy.contains('text')` — text-based, when the text is stable copy
4. `.oxd-specific-class` — **only** if unique and stable on the page
5. **AVOID**: `:nth-child()`, deeply nested CSS chains, XPath-style traversal — they break on the slightest DOM tweak

Whenever you pick a selector, explain *why* you chose that tier (see Learning Mode).

## Commands

- `npm run cy:open` — open the Cypress Test Runner (interactive).
- `npm run cy:run` — headless run, all specs.
- `npm run cy:run:dev` / `npm run cy:run:staging` — pass `environment=dev|staging` to `setupNodeEvents`; loads `cypress/config/<env>.json`.
- `npm run cy:run:chrome` — headless on Chrome.
- `npm run test:auth` — runs `cypress/e2e/auth/**/*.cy.js`. Pattern for any folder: `cypress run --spec 'cypress/e2e/<area>/**/*.cy.js'`.
- `npx cypress run --spec 'cypress/e2e/auth/login.cy.js'` — run a single spec file.
- `npm run report:merge && npm run report:generate` — merge per-spec JSON into `reports/merged.json` and emit HTML to `reports/html/`. (Mochawesome is configured with `overwrite: false`, so `reports/` accumulates between runs — clean it if you want a fresh report.)

## Auth Helpers

`cypress/support/commands.js` defines three login customs:

- `cy.loginViaUI(username, password)` — raw form fill, good for learning the flow.
- `cy.loginAsAdmin()` — reads `cypress/fixtures/users.json` and calls `loginViaUI`.
- `cy.loginWithSession(username, password)` — wraps `cy.session` keyed by `[username, password]`. **Prefer this in `beforeEach`** to avoid re-logging-in per test.

`cypress/support/e2e.js` swallows uncaught app exceptions globally (use cautiously) and hides XHR noise from the command log.

## Test Data

- Static credentials: `cypress/fixtures/users.json` (note: `ess.password` is a placeholder — replace before using).
- Dynamic data: Faker-backed generators in `cypress/utils/dataGenerator.js` — `generateUser`, `generateEmployee`, `generateLeaveRequest`, `randomString`, `randomEmail`.
- Constants (timeouts, role names, tag strings): `cypress/utils/constants.js`.

## Coding Rules

- **NEVER** use arbitrary `cy.wait(ms)`. Wait via assertions (`.should('be.visible')`, `.should('have.length', ...)`, `.should('include', '/dashboard')`).
- Assert visibility before interaction: `.should('be.visible')` before `.click()` / `.type()`.
- Use `cy.session()` (via `loginWithSession`) to preserve login state across tests.
- **One assertion per `it()` block when possible** — this is a learning project, isolation makes failures readable.
- Page object methods return `this` for chaining.
- Test descriptions follow `"should + action + expected outcome"` — e.g. `it('should log in with valid admin credentials and land on dashboard')`.
- Retries are set to `runMode: 2` in `cypress.config.js`; rely on robust selectors and assertions rather than retries to mask flake.

## Learning Mode Rules

This project exists to teach the user Cypress. Every interaction should reinforce that:

- **ALWAYS explain why** a selector, command, or approach was chosen — name the tradeoff against the alternatives.
- **Show actual test output.** Don't claim "it works" without running the spec; paste the relevant output.
- **Ask before destructive commands** (`rm`, force push, deleting tests, overwriting fixtures).
- **Surface learning moments** — when something non-obvious comes up (`cy.session` cache, command retry-ability, alias scoping, chainer vs. subject), call it out with "here's why this matters."
- **When stuck, narrate the debugging thought process** — what hypothesis, what evidence, what you'd check next. Don't silently flail.

## Current Status

- **Stage 1** (architecture planning) — DONE
- **Stage 2** (Cowork scaffold) — DONE
- **Stage 3** (first working spec) — IN PROGRESS
- **Currently working on**: Login spec for OrangeHRM (`cypress/e2e/auth/`)

## Module Roadmap

1. **Auth** — login, logout, invalid credentials ← *current*
2. **Dashboard** — navigation, widgets
3. **PIM** — add / search / edit employee
4. **Admin** — user management
5. **Leave** — apply, approve
6. **Recruitment** — vacancies, candidates

## Git Conventions

- **Commit messages**: Conventional Commits — `feat:`, `fix:`, `refactor:`, `docs:`, `test:`.
- **Commit cadence**: after each green test.
- **Branch naming**: `feature/<module>-<short-desc>` (e.g. `feature/auth-invalid-login`).
