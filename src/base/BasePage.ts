import type { Page } from '@playwright/test';

// Base class for shared functionality across all Page Objects
export abstract class BasePage {

    constructor(protected readonly page: Page) { }

    // Navigate using the baseURL configured for the current project
    async navigateTo(path: string = '/'): Promise<void> {
        await this.page.goto(path);
    }

    // Reload the current page while preserving the browser session
    async reloadPage(): Promise<void> {
        await this.page.reload();
    }

    // Return the current browser URL
    getCurrentUrl(): string {
        return this.page.url();
    }

    // Return the current page title
    async getPageTitle(): Promise<string> {
        return this.page.title();
    }

}