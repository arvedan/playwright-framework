import { test as base, expect } from '@playwright/test';
import { ExamplePage } from '@pages/ExamplePage';
import { ExampleService } from '@services/ExampleService';
import type { APIRequestContext } from '@playwright/test';


// Register custom Page Objects and API services here.
type TestFixtures = {
  examplePage: ExamplePage;
  exampleService: ExampleService;
  apiContext: APIRequestContext;
};

// Extend Playwright's built-in fixtures.
// Docs: https://playwright.dev/docs/test-fixtures
export const test = base.extend<TestFixtures>({

  // UI fixtures
  examplePage: async ({ page }, use) => {
    await use(new ExamplePage(page));
  },

  // Inject the independent API context into the service.
  exampleService: async ({ apiContext }, use) => {
    await use(new ExampleService(apiContext));
  },

  // Create an independent API context for API and hybrid E2E tests.
  // Docs: https://playwright.dev/docs/api/class-apirequest
  apiContext: async ({ playwright }, use) => {

    const baseURL = process.env.API_BASE_URL;

    if (!baseURL) {
      throw new Error('API_BASE_URL is not configured');
    }

    const context = await playwright.request.newContext({
      baseURL,
    });

    try {
      await use(context);
    } finally {
      // Release resources even if the test fails.
      await context.dispose();
    }

  },

});

export { expect };