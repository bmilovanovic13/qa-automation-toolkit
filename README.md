# QA Automation Toolkit

[![Java Automation](https://github.com/bmilovanovic13/qa-automation-toolkit/actions/workflows/java.yml/badge.svg)](https://github.com/bmilovanovic13/qa-automation-toolkit/actions/workflows/java.yml)
[![Playwright Automation](https://github.com/bmilovanovic13/qa-automation-toolkit/actions/workflows/playwright.yml/badge.svg)](https://github.com/bmilovanovic13/qa-automation-toolkit/actions/workflows/playwright.yml)

[![Allure Report](https://img.shields.io/badge/Allure-Latest%20Report-blue)](https://bmilovanovic13.github.io/qa-automation-toolkit/)

![Java](https://img.shields.io/badge/Java-21-orange)
![Selenium](https://img.shields.io/badge/Selenium-WebDriver-green)
![TestNG](https://img.shields.io/badge/TestNG-Testing-red)
![RestAssured](https://img.shields.io/badge/RestAssured-API-blue)
![Maven](https://img.shields.io/badge/Maven-Build-purple)
![Playwright](https://img.shields.io/badge/Playwright-UI_Automation-2EAD33)
![TypeScript](https://img.shields.io/badge/TypeScript-Testing-blue)
![Allure](https://img.shields.io/badge/Allure-Reporting-yellow)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI/CD-black)

---

## 📌 Overview

QA Automation Toolkit is a personal portfolio project focused on building practical and maintainable test automation solutions across multiple testing layers.

The project is designed to simulate real-world QA engineering work rather than showcase framework complexity.

Current areas of focus:

* UI Automation
* API Automation
* Hybrid UI/API Testing
* CI/CD Integration
* Test Reporting

The toolkit is structured as a collection of independent automation modules that can evolve separately while following the same engineering principles.

---

## 🔗 Quick Links

* 📊 Allure Report: https://bmilovanovic13.github.io/qa-automation-toolkit/
* ⚙️ GitHub Actions: Java Automation Pipeline
* ☕ Java Automation Module: [test-automation-java](./test-automation-java/README.md)
* 🎭 Playwright Automation Module: [ui-automation-playwright](./ui-automation-playwright/README.md)

---

## 🚀 Current Capabilities

### UI Automation (Selenium)

* Selenium WebDriver
* Page Object Model
* Fluent business flows
* Screenshot capture on failure
* Explicit wait abstraction
* Smoke and regression execution

### UI Automation (Playwright)

* Playwright Test with TypeScript
* Page Object Model and custom fixtures
* Login, cart, and checkout scenarios
* Chromium CI execution and HTML report artifacts

### API Automation

* RestAssured
* Reusable API client architecture
* Authentication testing
* Product validation
* Cart lifecycle testing
* Payment validation
* Stateful business flow testing
* Negative testing scenarios

### Hybrid UI/API Testing

* JWT-based browser authentication
* API-driven state setup
* API-to-UI data validation
* Reduced UI dependencies
* Faster end-to-end execution

### CI/CD & Reporting

* GitHub Actions
* Automated smoke execution
* Allure reporting
* GitHub Pages report publishing
* Test artifacts and logs
* Environment variable support

---

## 🧰 Repository Modules

### 🔹 Java Automation

**Tech Stack**

* Java
* Selenium WebDriver
* TestNG
* RestAssured
* Maven
* Allure Reporting
* GitHub Actions

**Coverage**

* UI testing
* API testing
* Hybrid testing
* Reporting
* CI/CD

👉 [test-automation-java](./test-automation-java/README.md)

---

### 🔹 Playwright Automation

**Tech Stack**

* Playwright Test
* TypeScript
* GitHub Actions

**Coverage**

* UI testing
* Login, cart, and checkout flows
* Page Object Model and custom fixtures
* Cross-browser execution (Chromium in CI; Firefox and WebKit locally)
* HTML reporting

👉 [ui-automation-playwright](./ui-automation-playwright/README.md)

---

### 🔹 k6 (Planned)

**Planned Focus**

* API performance testing
* Load testing
* Stress testing experiments

👉 [performance-testing-k6](./performance-testing-k6/README.md)

---

## 🧠 Engineering Principles

The project intentionally favors practical engineering decisions over framework complexity.

Main goals:

* Readability
* Maintainability
* Reusable business flows
* Realistic testing scenarios
* Minimal but useful abstractions
* CI-friendly design

---

## 📊 Reporting

The Java automation module includes:

* Allure reporting
* Request/response attachments
* Screenshot capture on failure
* Structured test steps
* Sensitive data masking
* Debug logging support

Latest report is automatically published via GitHub Pages.

### Playwright Automation

* HTML report uploaded as a GitHub Actions artifact
* Artifact is retained for 14 days

---

## 🔮 Roadmap

### Near Term

* Add Playwright API test coverage
* k6 performance testing module
* Additional business flow coverage

### Future Exploration

* Parallel execution
* Expanded hybrid testing
* Additional CI/CD workflows

---

## 👤 Author

Branko Milovanovic
