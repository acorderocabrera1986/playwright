import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* Run tests in parallel */
  fullyParallel: true,

  /* Fail the build in CI if you accidentally left test.only */
  forbidOnly: !!process.env.CI,

  /* Retries: 2 in CI, 1 locally (for network flakiness) */
  retries: process.env.CI ? 2 : 1,

  /* Parallel workers: 1 in CI, 50% of CPUs locally */
  workers: process.env.CI ? 1 : '50%',

  /* Test reporters */
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  /* Global settings for all tests */
  use: {
    /* Base URL to use with page.goto('/') */
    baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',

    /* Collect traces on first retry */
    trace: 'on-first-retry',

    /* Screenshot only on failure */
    screenshot: 'only-on-failure',

    /* Video only on first retry */
    video: 'on-first-retry',

    /* Action timeout */
    actionTimeout: 15_000,

    /* Navigation timeout */
    navigationTimeout: 45_000,
  },

  /* Global per-test timeout */
  timeout: 60_000,

  /* Expect assertion timeout */
  expect: {
    timeout: 10_000,
  },

  /* Browser projects */
  projects: [
    /* ── Authentication setup (runs first, only once) ── */
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },

    /* ── Projects that depend on auth setup ── */
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },

    /* ── Authentication tests (no storageState — test login itself) ── */
    {
      name: 'auth-tests',
      testMatch: /.*auth\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    /* ── Mobile ── */
    {
      name: 'mobile-chrome',
      use: {
        ...devices['Pixel 5'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],

  /* Test results output folder */
  outputDir: 'test-results/',
});
