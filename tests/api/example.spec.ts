import { test, expect } from '@fixtures/testFixtures';

test.describe('Example API Tests', () => {

  test('Verify API base URL connectivity', async ({ apiContext }) => {

    const response = await apiContext.get('/');

    // Adjust the expected status according to the target API.
    expect(response.status()).toBe(200);

  });

});