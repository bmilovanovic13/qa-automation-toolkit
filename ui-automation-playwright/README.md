# Playwright UI Automation

[![Playwright Automation](https://github.com/bmilovanovic13/qa-automation-toolkit/actions/workflows/playwright.yml/badge.svg)](https://github.com/bmilovanovic13/qa-automation-toolkit/actions/workflows/playwright.yml)

## 📌 Overview

This module contains SauceDemo end-to-end UI tests built with Playwright Test and TypeScript.

Page objects hold page-specific locators, actions, and reusable checks. Custom fixtures provide page objects to tests, which describe the user flows and their expected outcomes.

---

## 🧱 Project Structure

```text
ui-automation-playwright/
├── fixtures
│   └── customFixtures.ts
├── pages
│   ├── cartPage.ts
│   ├── checkoutCompletePage.ts
│   ├── checkoutInformationPage.ts
│   ├── checkoutOverviewPage.ts
│   ├── inventoryPage.ts
│   └── loginPage.ts
├── test-data
│   ├── products.ts
│   └── users.ts
├── tests
│   └── ui
│       ├── checkoutBillingTest.spec.ts
│       ├── inventoryProductTest.spec.ts
│       ├── loginTest.spec.ts
│       └── orderTest.spec.ts
├── package.json
├── package-lock.json
└── playwright.config.ts
```

---

## 🧪 Test Coverage

Current UI scenarios cover:

* Successful login, locked-out users, and invalid credentials
* Adding and removing products from the cart
* Checkout information validation
* Successful order completion and price verification

SauceDemo selectors use `data-test` attributes through Playwright's `getByTestId()`. Reusable user credentials and product details are stored in `test-data/`.

---

## ▶️ Setup and Running Tests

Install dependencies and the configured browsers:

```bash
npm ci
npx playwright install
```

Run all configured tests:

```bash
npm test
```

Run tests in headed mode or Playwright UI mode:

```bash
npm run test:headed
npm run test:ui
```

Open the HTML report from the latest test run:

```bash
npm run report
```

Run only the Chromium project:

```bash
npx playwright test --project=chromium
```

SauceDemo credentials in `test-data/users.ts` are public demo credentials, not secrets.

---

## 🚀 CI/CD and Reporting

The root-level `.github/workflows/playwright.yml` workflow runs on pushes and pull requests targeting `master` when the Playwright module or workflow changes. It can also be started manually.

CI uses Node.js 22 and runs the Chromium project. The HTML report is uploaded as a downloadable `playwright-report` artifact and retained for 14 days. Firefox and WebKit are configured for local execution but are not currently included in CI.

The Java Selenium workflow and its Allure report remain separate.

---

## 🔮 Next Step

* Add API test coverage to the Playwright module.

---

## 👤 Author

Branko Milovanovic