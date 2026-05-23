# TypeScript BDD Framework with Page Object Model

This sample repository demonstrates a TypeScript BDD test framework using Cucumber and Playwright, built around the Page Object Model (POM).

## Features

- Cucumber feature files for BDD scenarios
- Step definitions in TypeScript
- Page Object Model structure for maintainable UI tests
- Playwright browser automation

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Install Playwright browsers:
   ```bash
   npm run install:browser
   ```
3. Run tests:
   ```bash
   npm test
   ```

> If your local Playwright browser binary fails on Windows, set a local Chrome channel:
> ```bash
> BROWSER_CHANNEL=chrome npm test
> ```
> Or point to a custom Chromium executable:
> ```bash
> PLAYWRIGHT_CHROMIUM_EXECUTABLE="C:\\Path\\To\\chrome.exe" npm test
> ```

## Project structure

- `features/` – Cucumber feature files
- `step-definitions/` – TypeScript step implementations
- `pages/` – Page objects representing UI screens
- `support/` – Cucumber hooks, world and shared utilities

## Add tests

- Add feature files under `features/`
- Add step definition files under `step-definitions/`
- Add page objects under `pages/`
