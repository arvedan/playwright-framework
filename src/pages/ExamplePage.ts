import type { Page } from '@playwright/test';
import { BasePage } from '@base/BasePage';

// Template for creating new Page Objects.
// Rename this class and file according to the target application.
export class ExamplePage extends BasePage {

  // Add Locator to the Playwright import when declaring locators.
  // readonly inputField: Locator;
  // readonly submitButton: Locator;
  // readonly confirmationMessage: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators according to the target application.
    // Docs: https://playwright.dev/docs/locators

    // this.inputField = page.getByLabel('Field name');
    // this.submitButton = page.getByRole('button', { name: 'Submit' });
    // this.confirmationMessage = page.getByTestId('confirmation-message');
  }

  // Implement page-specific actions below.

}