import { test as base, expect } from '@playwright/test';
import { ExamplePage } from '@pages/ExamplePage';

// Register custom Page Objects here when adapting the template.
type TestFixtures = {
  examplePage: ExamplePage;
};

// Extend Playwright's built-in fixtures with custom Page Objects.
// Docs: https://playwright.dev/docs/test-fixtures
export const test = base.extend<TestFixtures>({

  examplePage: async ({ page }, use) => {
    await use(new ExamplePage(page));
  },

});

export { expect };