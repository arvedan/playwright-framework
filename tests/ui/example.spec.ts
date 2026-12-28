import { test, expect } from '@fixtures/testFixtures';

test.describe('Example UI Tests', () => {

  test('Verify base URL navigation', async ({
    examplePage,
    page,
    baseURL,
  }) => {

    // Ensure the UI base URL is configured before navigation
    if (!baseURL) {
      throw new Error('UI_BASE_URL is not configured');
    }

    await examplePage.open();

    await expect(page).toHaveURL(new URL('/', baseURL).href);

  });

});