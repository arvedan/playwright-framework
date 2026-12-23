import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

// Load local environment variables when a .env file is available
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export default defineConfig({

  // Root directory containing all automated tests
  testDir: './tests',

  //Default values:

  // Maximum execution time per individual test in milliseconds
  // Docs: https://playwright.dev/docs/test-timeouts
  timeout: 30000,

  // Maximum waiting time for auto-retrying assertions
  // Docs: https://playwright.dev/docs/test-timeouts#expect-timeout
  expect: {
    timeout: 5000,
  },

  // Disable retries locally and allow two retries in CI
  // Docs: https://playwright.dev/docs/test-retries
  retries: process.env.CI ? 2 : 0,

  // Run tests sequentially within each file by default
  // Docs: https://playwright.dev/docs/test-parallel
  fullyParallel: false,

  // Use 50% of logical CPU cores locally and one worker in CI
  // Docs: https://playwright.dev/docs/test-parallel#limit-workers
  workers: process.env.CI ? 1 : '50%',

  // Display test results in the terminal and generate an HTML report
  // Docs: https://playwright.dev/docs/test-reporters
  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never',
    }],
  ],

  // Shared configuration across all Playwright projects
  use: {

    // Capture screenshots only when a test fails
    // Docs: https://playwright.dev/docs/api/class-testoptions#test-options-screenshot
    screenshot: 'only-on-failure',

    // Keep video recordings only for failed tests
    // Docs: https://playwright.dev/docs/api/class-testoptions#test-options-video
    video: 'retain-on-failure',

    // Keep execution traces only for failed tests
    // Docs: https://playwright.dev/docs/api/class-testoptions#test-options-trace
    trace: 'retain-on-failure',

  },
  
  projects: [

    // UI testing - Individual components and user interactions
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        baseURL: process.env.UI_BASE_URL ?? '',
      },
    },

    // API testing - REST endpoints and business rules
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: process.env.API_BASE_URL ?? '',
      },
    },

    // End-to-end testing - Complete business workflows
    {
      name: 'e2e',
      testDir: './tests/e2e',
      use: {
        baseURL: process.env.E2E_BASE_URL ?? '',
      },
    },

  ],
});