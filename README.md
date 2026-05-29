# Playwright Best Practices Project

E2E test project with Playwright using industry best practices.

## Technologies

- [Playwright](https://playwright.dev/) v1.44+
- TypeScript 5
- Site under test: [Practice Software Testing](https://practicesoftwaretesting.com)

## Project structure

```
playwright_proyect/
├── src/
│   ├── pages/               # Page Object Models (POM)
│   │   ├── BasePage.ts      # Base class with common methods
│   │   ├── LoginPage.ts     # POM for the login page
│   │   ├── DashboardPage.ts # POM for the dashboard/home
│   │   └── index.ts         # Barrel exports
│   ├── fixtures/
│   │   └── index.ts         # Custom fixtures (POM injection)
│   ├── helpers/
│   │   └── auth.helper.ts   # Authentication helper
│   └── data/
│       └── users.ts         # Test data (users)
│
├── tests/
│   ├── auth/
│   │   ├── auth.setup.ts    # Setup: single login, saves storageState
│   │   └── auth.spec.ts     # Authentication tests (login/logout)
│   ├── login/
│   │   └── login.spec.ts    # Login form UI tests
│   └── dashboard/
│       └── dashboard.spec.ts # Dashboard tests (requires auth)
│
├── playwright/.auth/        # Session state (git-ignored)
├── playwright.config.ts     # Main configuration
├── tsconfig.json
├── package.json
└── .env.example
```

## Installation

```bash
npm install
npx playwright install
```

## Configuration

Copy `.env.example` to `.env` and adjust the values if needed:

```bash
copy .env.example .env
```

## Running tests

```bash
# All tests (parallel, all browsers)
npm test

# Single browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Visual UI mode
npm run test:ui

# Debug mode (step by step)
npm run test:debug

# Open HTML report
npm run test:report
```

## Best practices applied

### 1. Page Object Model (POM)
Each page has its own class that encapsulates selectors and actions. Tests never access locators directly — they only call POM methods.

### 2. Parallel execution
`fullyParallel: true` in `playwright.config.ts`. Workers use 50% of available CPUs locally and 1 in CI.

### 3. Optimised authentication (storageState)
The `setup` project logs in **once** and saves cookies + localStorage to `playwright/.auth/user.json`. The `chromium`, `firefox`, `webkit` and `mobile-chrome` projects reuse that state, avoiding a login in every test.

```
setup (auth.setup.ts)
    ↓ generates playwright/.auth/user.json
chromium / firefox / webkit / mobile-chrome
    ↓ load storageState automatically
dashboard.spec.ts  ← already authenticated from the start
```

### 4. Custom fixtures
`src/fixtures/index.ts` extends Playwright's `test` by injecting Page Objects as parameters, eliminating boilerplate in every test.

### 5. Data separated from code
Credentials and test data live in `src/data/users.ts` and can be overridden with environment variables.

### 6. Multiple reporters
HTML, console list and JSON are generated simultaneously.
